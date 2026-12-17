/**
 * AZFoundry download landing.
 * Author: Aziel Eliab only. Apache-2.0. Forks always allowed.
 * Version 0.1.0 matches package.json. No invented release.
 * This tracker is not deployed.
 */

export const VERSION = "0.1.0";
export const AUTHOR = "Aziel Eliab";
export const PRODUCT = "AZFoundry";
export const SLUG = "azfoundry";
export const HOST = "https://azfoundry-download-tracker.vibelock.workers.dev";
export const GITHUB_REPO = "https://github.com/AzielEliab/AZFoundry";
export const DEFAULT_ASSET = "azfoundry-0.1.0.tar.gz";
export const PERSON_ID = "https://www.azieleliab.com/#aziel";
export const DESCRIPTION =
  "Inspect whether a benign design manifest has minimum reproducibility evidence. Advisory preview only.";

export const THEME = {
  dark: {
    bg: "#12110e",
    ink: "#f6f1e7",
    muted: "#d4cbbd",
    line: "#3c362c",
    card: "#1c1a16",
    btnBg: "#f6f1e7",
    btnInk: "#1a1408",
    focus: "#ffe08a",
    gold: "#d4af37",
  },
  light: {
    bg: "#f7f4ee",
    ink: "#1c1914",
    muted: "#3f382e",
    line: "#d5ccbf",
    card: "#fffdf8",
    btnBg: "#1c1914",
    btnInk: "#f7f4ee",
    focus: "#5c4510",
    gold: "#8a6a12",
  },
};

const LICENSE = "https://www.apache.org/licenses/LICENSE-2.0";
const CATALOG = "https://aziel-runtime.vibelock.workers.dev/";
const DONATE = "https://www.azieleliab.com/donate";
const LIBRARY = "https://www.azielcorpuslibrary.net/";
const HOW_TO_CITE =
  "Eliab, Aziel. (2026). AZFoundry 0.1.0 [Software]. Apache-2.0. https://github.com/AzielEliab/AZFoundry";

/** Product-specific launch parts. Not another slug's copy. */
export const LAUNCH_PARTS = Object.freeze([
  {
    tag: "#azfoundry",
    title: "AZFoundry",
    body: "Inspect whether a benign design manifest has minimum reproducibility evidence. Positive results are advisory only. This download tracker is not deployed.",
  },
  {
    tag: "#azfoundry-manifest",
    title: "Manifest",
    body: "A manifest carries designId, revision, artifactDigest (sha256), license, bomCount, verificationPlan, and benignScope. Unknown fields, bad types, and out-of-policy sizes or ids are rejected.",
  },
  {
    tag: "#azfoundry-reproducibility",
    title: "Reproducibility",
    body: "Fixture times are fixture-supplied Unix seconds. They are not trusted timestamps. The starter does not contact a network, write a receipt, or mint a runtime proof.",
  },
  {
    tag: "#azfoundry-advisory",
    title: "Advisory preview",
    body: "A passing preview returns metadata_only review advice. It does not certify a design, authorize fabrication, or stand in for human review of substitutions and manufacturing safety.",
  },
  {
    tag: "#azfoundry-scope",
    title: "Benign scope",
    body: "benignScope must be true. A false scope returns out_of_scope. A missing verification plan or a zero bomCount returns incomplete_manifest.",
  },
  {
    tag: "#azfoundry-archive",
    title: "Counted archive",
    body: "The counted file is azfoundry-0.1.0.tar.gz built from this repository at package.json 0.1.0. GET /download and GET /go return that gzip with HTTP 200. Forks are always allowed.",
  },
]);

export const ABOUT_AZIEL = Object.freeze({
  person_id: PERSON_ID,
  identity: AUTHOR,
  public_identity: "The public identity is the published work.",
  goals: [
    "Understand the work, not the person.",
    "Build receipt-first, local-first software and public MASTER records.",
    "Keep looking. A finished object is an excuse to stop.",
  ],
  philosophy: [
    "Knowing is collection. A face, a timeline, a tone you could imitate. Understanding is subtraction. Take the man away and see whether anything is still true.",
    "A self is a weather system. It passes. Work is what does not require the weather to continue existing. If you need my presence to feel the meaning, you have not found the meaning. You have found company.",
    "I am not withholding a life. I am refusing to let a life become the proof.",
  ],
  mission: [
    "You don't get to know me. You get to understand the work.",
    "I do not want disciples. Disciples end the question in my favor. I want the question to outlive the favor. What cannot survive disagreement was never knowledge. It was allegiance.",
    "If the work holds, the name was only a handle on the door.",
  ],
  status: [
    "Living publisher of Aziel Runtime, Aziel Digital Library, GodLock (product), and He Didn't Jump.",
    "Person @id is locked at https://www.azieleliab.com/#aziel.",
    "Residual uncertainty stays. Do not flatten GodLock scores into certainty.",
  ],
  not: [
    "Not a biography.",
    "Not a legal name, home, employer, family, or court matter.",
    "GodLock is a product name, not this Person.",
  ],
});

const ABOUT_SOURCES = Object.freeze([
  "https://www.azieleliab.com/about",
  "https://www.azieleliab.com/llms.txt",
  "https://www.azieleliab.com/person.jsonld",
  "https://www.azieleliab.com/who-is-aziel-eliab.txt",
]);

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, mcp-session-id, User-Agent, Authorization",
  };
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function css() {
  const d = THEME.dark;
  const l = THEME.light;
  return `
    :root { color-scheme: dark light; }
    body { margin: 0; font-family: ui-sans-serif, system-ui, sans-serif; background: ${d.bg}; color: ${d.ink}; }
    a { color: inherit; }
    .wrap { max-width: 44rem; margin: 0 auto; padding: 2rem 1.25rem 4rem; }
    .brandrow { display: flex; align-items: center; justify-content: flex-start; gap: 12px; margin: 0 0 1.15rem; }
    .brandmark { width: 40px; height: 40px; border-radius: 10px; object-fit: cover; flex: 0 0 auto; box-shadow: 0 0 0 1px #d4af3733; }
    .stamp { margin: 0; color: ${d.gold}; font-size: 0.88rem; letter-spacing: 0.02em; }
    h1 { font-size: 2.4rem; margin: 0 0 0.5rem; }
    .lede { color: ${d.muted}; font-size: 1.1rem; line-height: 1.45; }
    .dl { display: inline-block; margin: 1rem 0; padding: 0.75rem 1.2rem; background: ${d.btnBg}; color: ${d.btnInk}; text-decoration: none; border-radius: 0.4rem; font-weight: 700; }
    .section { margin-top: 2rem; padding: 1rem 1.1rem; background: ${d.card}; border: 1px solid ${d.line}; border-radius: 0.6rem; }
    .quiet, .os { color: ${d.muted}; }
    .hashtag { color: ${d.gold}; font-weight: 600; letter-spacing: 0.01em; }
    .launch-chips { margin: 0.35rem 0 0.8rem; display: flex; flex-wrap: wrap; gap: 0.3rem 0.55rem; }
    .launch-chips .hashtag { font-size: 0.82rem; }
    .launch-parts article { margin: 0.7rem 0 0; }
    .skip { position: absolute; left: -999px; }
    .skip:focus { left: 1rem; top: 1rem; background: ${d.btnBg}; color: ${d.btnInk}; padding: 0.4rem 0.6rem; }
    a:focus-visible, .dl:focus-visible { outline: 3px solid ${d.focus}; outline-offset: 3px; }
    pre { overflow: auto; padding: 0.8rem; background: ${d.bg}; border-radius: 0.4rem; }
    @media (prefers-color-scheme: light) {
      body { background: ${l.bg}; color: ${l.ink}; }
      .lede, .quiet, .os { color: ${l.muted}; }
      .dl { background: ${l.btnBg}; color: ${l.btnInk}; }
      .section { background: ${l.card}; border-color: ${l.line}; }
      .stamp, .hashtag { color: ${l.gold}; }
      pre { background: ${l.bg}; }
      a:focus-visible, .dl:focus-visible { outline-color: ${l.focus}; }
    }
  `;
}

export function citePayload() {
  return {
    author: AUTHOR,
    identity: "Aziel Eliab only",
    title: "AZFoundry",
    slug: SLUG,
    version: VERSION,
    homepage: HOST + "/",
    about: HOST + "/about",
    github: GITHUB_REPO,
    download: HOST + "/download",
    stats: HOST + "/stats",
    install: HOST + "/install.sh",
    openapi: HOST + "/openapi.json",
    skill: HOST + "/v1/skill",
    mcp: HOST + "/mcp",
    catalog: CATALOG,
    license: "Apache-2.0",
    license_url: LICENSE,
    forks: "always allowed",
    deployed: false,
    one_line: DESCRIPTION,
    asset: DEFAULT_ASSET,
    sigil: HOST + "/sigil.png",
    how_to_cite: HOW_TO_CITE,
    zenodo_status: "no_doi_invented",
    person_id: PERSON_ID,
    about_aziel: ABOUT_AZIEL,
    worker_launch: {
      spec: "AZRT-WORKER-LAUNCH-1.0",
      hashtag_parts: LAUNCH_PARTS.map((part) => part.tag),
      about_aziel: "#about-aziel",
      foldlock_corpus_tip: "#foldlock-corpus-tip",
    },
    note: "Version 0.1.0 is package.json. The archive is built from this repository. GitHub Releases has no asset. Identity is Aziel Eliab only. Forks are always allowed. This download tracker is not deployed.",
  };
}

function sitemapXml() {
  const paths = ["/", "/about", "/download", "/stats", "/install.sh", "/sigil.png", "/v1/skill", "/v1/health", "/openapi.json", "/mcp", "/cite.json", "/llms.txt"];
  const urls = paths.map((p) => `  <url><loc>${HOST}${p === "/" ? "/" : p}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
  <url><loc>${GITHUB_REPO}</loc></url>
</urlset>
`;
}

function robotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${HOST}/sitemap.xml
`;
}

function llmsTxt() {
  return `# AZFoundry

Author: Aziel Eliab
One-line: ${DESCRIPTION}
Version: ${VERSION}
GitHub: ${GITHUB_REPO}
Homepage: ${HOST}/
About: ${HOST}/about
Download: ${HOST}/download
Stats: ${HOST}/stats
Asset: ${DEFAULT_ASSET} (source archive from this repository; package.json ${VERSION})
Install: ${HOST}/install.sh
OpenAPI: ${HOST}/openapi.json
Skill: ${HOST}/v1/skill
MCP: ${HOST}/mcp
Catalog: ${CATALOG}
Cite: ${HOST}/cite.json
Rose-star brand mark: ${HOST}/sigil.png
Local: npm test && npm run preview -- fixtures/example.json
Counts: project|owner|repo|branch|fork. /v1 and /mcp do not increment.
Deployed: no. This download tracker is not deployed.
Identity: Aziel Eliab only
Person @id: ${PERSON_ID}
License: Apache-2.0
Forks: always allowed
DOI: none invented.

## About Aziel

Person @id: ${PERSON_ID}. Identity Aziel Eliab only. GodLock is a product name.
${ABOUT_AZIEL.mission[0]}
The public identity is the published work.
${ABOUT_AZIEL.goals.map((line) => `- Goal: ${line}`).join("\n")}
${ABOUT_AZIEL.mission.slice(1).map((line) => `- Mission: ${line}`).join("\n")}
Published work surfaces only. Sources: ${ABOUT_SOURCES.join(" · ")}

## FoldLock corpus tip

AZCL-FOLD-TIP-1.0 is a hash-verified library tip (published label REAL).
The full Aziel Digital Library remains on ${LIBRARY} (published label LIVE).
This download tracker does not contain that library. full_library_in_process is false.
This download tracker is not deployed.
`;
}

export function handleSeoRoutes(request, url) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const headers = { ...corsHeaders(), "Cache-Control": "private, no-store" };
  if (url.pathname === "/cite.json") {
    return new Response(JSON.stringify(citePayload(), null, 2), {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/sitemap.xml") {
    return new Response(sitemapXml(), {
      status: 200,
      headers: { "Content-Type": "application/xml; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/robots.txt") {
    return new Response(robotsTxt(), {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/llms.txt" || url.pathname === "/ai.txt") {
    return new Response(llmsTxt(), {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8", ...headers },
    });
  }
  return null;
}

function breakdownList(stats) {
  const rows = stats.breakdown || [];
  if (!rows.length) return "<li>No downloads yet.</li>";
  return rows
    .map((b) => `<li><code>${escapeHtml(b.owner)}/${escapeHtml(b.repo)}</code> branch <code>${escapeHtml(b.branch)}</code> fork=${escapeHtml(b.fork)} → ${escapeHtml(b.count)}</li>`)
    .join("");
}

function listHtml(items) {
  return items.map((line) => `<li>${escapeHtml(line)}</li>`).join("");
}

function brandRowHtml() {
  return `<header class="brandrow">
      <img class="brandmark" src="/sigil.png" width="40" height="40" alt="Rose-star — Aziel Eliab" decoding="async">
      <p class="stamp">${escapeHtml(AUTHOR)}</p>
    </header>`;
}

function launchPartsHtml() {
  const chips = LAUNCH_PARTS
    .map((part) => `<span class="hashtag">${escapeHtml(part.tag)}</span>`)
    .join(" ");
  const articles = LAUNCH_PARTS
    .map((part) => `        <article class="launch-part" id="${escapeHtml(part.tag.slice(1))}">
          <h3><span class="hashtag">${escapeHtml(part.tag)}</span> ${escapeHtml(part.title)}</h3>
          <p>${escapeHtml(part.body)}</p>
        </article>`)
    .join("\n");
  return `<section class="section launch-parts" id="launch-parts" data-slug="${SLUG}" aria-labelledby="launch-heading">
        <h2 id="launch-heading">Launch parts</h2>
        <p class="launch-chips">${chips}</p>
        <p>Product-specific <code>#hashtag</code> parts for <strong>${escapeHtml(PRODUCT)}</strong> (<code>${SLUG}</code>). Person <code>@id</code> <a href="${PERSON_ID}">${PERSON_ID}</a>.</p>
${articles}
      </section>`;
}

function aboutAzielHtml() {
  return `<section class="section about-aziel" id="about-aziel" aria-labelledby="about-aziel-heading">
        <h2 id="about-aziel-heading">About Aziel <span class="hashtag">#about-aziel</span></h2>
        <p>${escapeHtml(ABOUT_AZIEL.mission[0])} ${escapeHtml(ABOUT_AZIEL.public_identity)}</p>
        <p>Person <a href="${PERSON_ID}">@id</a> ${PERSON_ID}. Identity ${escapeHtml(ABOUT_AZIEL.identity)} only. GodLock is a product name.</p>
        <h3>Goals</h3>
        <ul>${listHtml(ABOUT_AZIEL.goals)}</ul>
        <h3>Philosophy</h3>
        <ul>${listHtml(ABOUT_AZIEL.philosophy)}</ul>
        <h3>Mission</h3>
        <ul>${listHtml(ABOUT_AZIEL.mission)}</ul>
        <h3>Status</h3>
        <ul>${listHtml(ABOUT_AZIEL.status)}</ul>
        <h3>Not this</h3>
        <ul>${listHtml(ABOUT_AZIEL.not)}</ul>
        <p class="quiet">Published machine / Person surfaces only: ${ABOUT_SOURCES.map((u) => `<a href="${escapeHtml(u)}">${escapeHtml(u.replace("https://www.azieleliab.com/", "/"))}</a>`).join(" · ")}.</p>
      </section>`;
}

function foldTipHtml() {
  return `<section class="section" id="foldlock-corpus-tip" aria-labelledby="fold-heading">
        <h2 id="fold-heading">FoldLock corpus tip <span class="hashtag">#foldlock-corpus-tip</span></h2>
        <p>AZCL-FOLD-TIP-1.0 is a hash-verified library tip (published label REAL). The full Aziel Digital Library remains on <a href="${LIBRARY}">${LIBRARY}</a> (published label LIVE). In-process D1 is SLOT unless CORPUS_D1 is bound. <code>full_library_in_process</code> is false.</p>
        <p>This download tracker does not contain that library. This download tracker is not deployed.</p>
      </section>`;
}

export function renderHome(stats, options = {}) {
  const downloads = Number(stats.downloads != null ? stats.downloads : stats.total) || 0;
  const views = Number(stats.views) || 0;
  const n = downloads.toLocaleString("en-US");
  const downloadWord = downloads === 1 ? "download" : "downloads";
  const gh = stats.github || {};
  const aboutPage = options.page === "about";
  const title = aboutPage ? "About Aziel — AZFoundry" : "AZFoundry";
  const canonical = aboutPage ? `${HOST}/about` : `${HOST}/`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${escapeHtml(DESCRIPTION)}">
<meta name="author" content="${AUTHOR}">
<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="${THEME.dark.bg}" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="${THEME.light.bg}" media="(prefers-color-scheme: light)">
<link rel="canonical" href="${canonical}">
<link rel="icon" href="/sigil.png" type="image/png">
<style>${css()}</style>
</head>
<body>
  <a class="skip" href="#download">Skip to download</a>
  <div class="wrap">
    ${brandRowHtml()}
    <header class="hero">
      <h1>AZFoundry</h1>
      <p class="lede">${escapeHtml(DESCRIPTION)}</p>
      <a class="dl" id="download" href="/download">Download</a>
      <p class="os" id="os-line">Node.js 20 or newer. One source archive, version ${VERSION}. This download tracker is not deployed.</p>
    </header>
    <main>
      ${launchPartsHtml()}
      <section class="section" aria-labelledby="count-heading">
        <h2 id="count-heading">Counted downloads</h2>
        <p class="countline">${escapeHtml(n)} ${downloadWord} on this Worker, summed across branches and forks. Views ${escapeHtml(views)}.</p>
        <p class="quiet">Archive ${escapeHtml(DEFAULT_ASSET)}. Version ${VERSION} is the version in package.json. Stars ${escapeHtml(gh.stars || 0)} · forks ${escapeHtml(gh.forks || 0)}. Forks are always allowed.</p>
        <pre id="install-cmd">curl -fsSL -A 'Mozilla/5.0' ${HOST}/install.sh | bash</pre>
        <details>
          <summary>Per owner, repo, branch, and fork</summary>
          <ul>${breakdownList(stats)}</ul>
        </details>
      </section>
      ${aboutAzielHtml()}
      ${foldTipHtml()}
    </main>
    <footer>
      <p>Apache-2.0 · forks always allowed · ${AUTHOR} · AZFoundry ${VERSION}</p>
      <p><a href="${GITHUB_REPO}">GitHub</a> · <a href="/stats">Stats</a> · <a href="/about">About</a> · <a href="/v1/skill">Skill</a> · <a href="/openapi.json">OpenAPI</a> · <a href="/mcp">MCP</a> · <a href="/count">Count</a></p>
      <p>Support the work → <a href="${DONATE}">${DONATE}</a></p>
    </footer>
  </div>
</body>
</html>
`;
}
