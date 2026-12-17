import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { test } from "node:test";
import assert from "node:assert/strict";
import { handleRequest, parseDims, TRACKER } from "../src/index.js";
import { invariantHolds } from "../src/stats-shape.js";
import { LAUNCH_PARTS } from "../src/home.js";

const ARCHIVE = new URL("../public/azfoundry-0.1.0.tar.gz", import.meta.url);
const SIGIL = new URL("../public/sigil.png", import.meta.url);
const archiveBytes = readFileSync(ARCHIVE);
const sigilBytes = readFileSync(SIGIL);
const HOST = "https://azfoundry-download-tracker.vibelock.workers.dev";

const STATS_KEYS = [
  "project",
  "total",
  "views",
  "downloads",
  "by_repo",
  "by_branch",
  "by_fork",
  "breakdown",
  "summed",
  "github",
  "views_human",
  "views_bot",
  "downloads_human",
  "downloads_bot",
  "human",
  "bot",
  "classification",
  "note",
];

function mockKv() {
  const store = new Map();
  return {
    async get(key) {
      return store.has(key) ? store.get(key) : null;
    },
    async put(key, value) {
      store.set(key, String(value));
    },
    async list() {
      return { keys: [...store.keys()].map((name) => ({ name })), list_complete: true };
    },
  };
}

function mockEnv() {
  return {
    DOWNLOADS: mockKv(),
    ASSETS: {
      async fetch(request) {
        const path = new URL(request.url).pathname;
        if (path === "/azfoundry-0.1.0.tar.gz") {
          return new Response(archiveBytes, {
            status: 200,
            headers: { "Content-Length": String(archiveBytes.length) },
          });
        }
        if (path === "/sigil.png") {
          return new Response(sigilBytes, { status: 200 });
        }
        return new Response("missing", { status: 404 });
      },
    },
  };
}

function request(path, { method = "GET", headers = {}, body } = {}) {
  return new Request(HOST + path, { method, headers, body });
}

async function withOfflineGithub(fn) {
  const previous = globalThis.fetch;
  globalThis.fetch = async () => {
    throw new Error("offline");
  };
  try {
    return await fn();
  } finally {
    globalThis.fetch = previous;
  }
}

test("parseDims marks a foreign owner as a fork", () => {
  const dims = parseDims({ owner: "other", repo: "AZFoundry", branch: "dev" });
  assert.equal(dims.project, "azfoundry");
  assert.equal(dims.fork, "1");
  assert.equal(dims.branch, "dev");
  const origin = parseDims({ owner: "AzielEliab", repo: "AZFoundry" });
  assert.equal(origin.fork, "0");
});

test("GET /stats matches the memory tracker shape and does not increment", async () => {
  await withOfflineGithub(async () => {
    const env = mockEnv();
    const first = await handleRequest(request("/stats"), env);
    const second = await handleRequest(request("/stats"), env);
    assert.equal(first.status, 200);
    assert.match(first.headers.get("content-type"), /application\/json/);
    const body = await first.json();
    const again = await second.json();
    assert.deepEqual(Object.keys(body).sort(), STATS_KEYS.slice().sort());
    assert.equal(body.project, "azfoundry");
    assert.equal(body.total, 0);
    assert.equal(body.views, 0);
    assert.equal(body.downloads, 0);
    assert.deepEqual(body.by_fork, { "0": 0, "1": 0 });
    assert.deepEqual(body.github.stars, 0);
    assert.equal(body.views, body.views_human + body.views_bot);
    assert.equal(body.downloads, body.downloads_human + body.downloads_bot);
    assert.equal(invariantHolds(body), true);
    assert.equal(body.classification.bot_score_threshold, 30);
    assert.deepEqual(again, body);
  });
});

test("GET /download and GET /go serve the archive with HTTP 200", async () => {
  await withOfflineGithub(async () => {
    const env = mockEnv();
    for (const path of ["/download", "/go"]) {
      const res = await handleRequest(request(path, {
        headers: { "User-Agent": "Mozilla/5.0 (test)" },
      }), env);
      assert.equal(res.status, 200, path);
      assert.equal(res.headers.get("location"), null, path);
      assert.equal(res.headers.get("content-type"), "application/gzip");
      assert.match(res.headers.get("content-disposition"), /azfoundry-0\.1\.0\.tar\.gz/);
      const bytes = new Uint8Array(await res.arrayBuffer());
      assert.equal(bytes[0], 0x1f);
      assert.equal(bytes[1], 0x8b);
      assert.equal(bytes.length, archiveBytes.length);
    }
    const head = await handleRequest(request("/download", { method: "HEAD" }), env);
    assert.equal(head.status, 200);
    assert.equal(head.headers.get("location"), null);
    assert.equal(await head.text(), "");
    const stats = await (await handleRequest(request("/stats"), env)).json();
    assert.equal(stats.downloads, 2);
    assert.equal(stats.by_fork["0"], 2);
    assert.equal(stats.views, 0);
    assert.equal(invariantHolds(stats), true);
  });
});

test("an unknown asset is not a GitHub redirect", async () => {
  await withOfflineGithub(async () => {
    const env = mockEnv();
    const res = await handleRequest(request("/download?asset=other.tar.gz"), env);
    assert.equal(res.status, 404);
    assert.equal(res.headers.get("location"), null);
    const body = await res.json();
    assert.equal(body.hosted, TRACKER.asset);
  });
});

test("POST /event counts a fork without serving a redirect", async () => {
  await withOfflineGithub(async () => {
    const env = mockEnv();
    const res = await handleRequest(request("/event", {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": "Mozilla/5.0 (test)" },
      body: JSON.stringify({ owner: "forker", repo: "AZFoundry", branch: "patch", fork: true }),
    }), env);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.ok, true);
    assert.equal(body.fork, "1");
    assert.equal(body.key, "azfoundry|forker|AZFoundry|patch|1");
    const stats = await (await handleRequest(request("/stats"), env)).json();
    assert.equal(stats.by_fork["1"], 1);
    assert.equal(stats.by_repo["forker/AZFoundry"], 1);
  });
});

test("homepage stamps the rose-star, AZFoundry hashtags, and About Aziel", async () => {
  await withOfflineGithub(async () => {
    const env = mockEnv();
    const res = await handleRequest(request("/", {
      headers: { "User-Agent": "Mozilla/5.0 (test)" },
    }), env);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /class="brandmark" src="\/sigil\.png"/);
    assert.match(html, /alt="Rose-star — Aziel Eliab"/);
    assert.match(html, /id="about-aziel"/);
    assert.match(html, /About Aziel/);
    assert.match(html, /forks always allowed/i);
    assert.match(html, /not deployed/i);
    assert.doesNotMatch(html, /Everblooming/);
    assert.doesNotMatch(html, /everblooming/);
    assert.doesNotMatch(html, /Elroi/);
    for (const part of LAUNCH_PARTS) {
      assert.match(html, new RegExp(`id="${part.tag.slice(1)}"`));
      assert.match(html, new RegExp(part.tag.replace("#", "\\#")));
    }
    const about = await handleRequest(request("/about"), env);
    const aboutHtml = await about.text();
    assert.match(aboutHtml, /id="about-aziel"/);
    assert.match(aboutHtml, /#azfoundry-manifest/);
    const stats = await (await handleRequest(request("/stats"), env)).json();
    assert.equal(stats.views, 1);
    assert.equal(stats.downloads, 0);
  });
});

test("sigil route returns the rose-star bytes and /v1 does not increment", async () => {
  await withOfflineGithub(async () => {
    const env = mockEnv();
    const sigil = await handleRequest(request("/sigil.png"), env);
    assert.equal(sigil.status, 200);
    assert.equal(sigil.headers.get("content-type"), "image/png");
    assert.equal(sigil.headers.get("x-aziel-sigil"), "Everblooming");
    const bytes = new Uint8Array(await sigil.arrayBuffer());
    assert.equal(bytes.length, sigilBytes.length);
    assert.equal(bytes[0], 0x89);
    const health = await handleRequest(request("/v1/health"), env);
    const body = await health.json();
    assert.equal(body.deployed, false);
    assert.equal(body.kv_increment, false);
    assert.equal(body.author, "Aziel Eliab");
    const mcp = await handleRequest(request("/mcp"), env);
    assert.equal(mcp.status, 200);
    const stats = await (await handleRequest(request("/stats"), env)).json();
    assert.equal(stats.views, 0);
    assert.equal(stats.downloads, 0);
  });
});

test("packed archive is the repository gzip and names azfoundry-0.1.0", () => {
  assert.equal(archiveBytes[0], 0x1f);
  assert.equal(archiveBytes[1], 0x8b);
  const raw = gunzipSync(archiveBytes);
  const text = Buffer.from(raw).toString("latin1");
  assert.match(text, /azfoundry-0\.1\.0\/package\.json/);
  assert.match(text, /"name": "azfoundry"/);
});

test("wrangler config binds the live AZFOUNDRY_DOWNLOADS KV id and the required worker name", () => {
  const toml = readFileSync(new URL("../wrangler.toml", import.meta.url), "utf8");
  assert.match(toml, /name = "azfoundry-download-tracker"/);
  assert.match(toml, /workers_dev = true/);
  assert.match(toml, /account_id = "ac575a9b822bea2bed97d0ab73aed238"/);
  assert.match(toml, /AZFOUNDRY_DOWNLOADS/);
  const kvIds = [...toml.matchAll(/\[\[kv_namespaces\]\][\s\S]*?\nid = "([0-9a-f]{32})"/g)].map((m) => m[1]);
  assert.deepEqual(kvIds, ["88fe67ebbc9e44d695155d150c3b906c"]);
});
