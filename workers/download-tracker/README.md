# AZFoundry download tracker

Worker name: `azfoundry-download-tracker`.

This source is the landing and counted download. It is not deployed. Tests and a pull request do not deploy it. A deploy happens only after an explicit operator OK, Cloudflare login, and a new KV namespace. Do not describe this tracker as LIVE.

Expected route after that deploy: `https://azfoundry-download-tracker.vibelock.workers.dev/`

`GET /download` and `GET /go` return `public/azfoundry-0.1.0.tar.gz` with HTTP 200 (`Content-Type: application/gzip`, `Content-Disposition: attachment`). They do not redirect to GitHub. The archive is the repository tree at package.json version **0.1.0**. GitHub Releases has no asset. Do not invent another version.

The Worker UI stamps the rose-star brand mark (`public/sigil.png`, the same bytes as https://www.azieleliab.com/sigil.png) as a visual mark. Public HTML does not use the everblooming label. `GET /sigil.png` sets `X-Aziel-Sigil: Everblooming`.

The homepage and `/about` include AZFoundry `#hashtag` parts and the About Aziel section. Identity on public surfaces is Aziel Eliab only.

## Count

KV binding `DOWNLOADS`. Create a new namespace titled `AZFOUNDRY_DOWNLOADS` and replace the placeholder id in `wrangler.toml` before deploy. The checked-in id is the all-zero placeholder `00000000000000000000000000000000`. Do not reuse another product's namespace. This repository does not create the namespace.

Key layout: `azfoundry|owner|repo|branch|fork`.

`GET /` counts a page view. `GET /download` and `GET /go` count a download. Totals on `GET /count` and `GET /stats` sum every branch and fork. `POST /event` records a fork or branch when the caller sends `{owner,repo,branch,fork}`.

Human/bot display uses strategy (b): `views_bot = views - views_human` and the same for downloads. Threshold 30. Pre-split remainder displays as bot. Counters are never reset, sampled, or inflated.

`/v1`, `/mcp`, and `/v1/mesh/*` do not increment. GET never enables mesh. FragGate stays the executable door: `/v1/fraggate/*` and `/v1/mesh/*` proxy to aziel-runtime. This Worker does not run `preview`.

## Local

```bash
cd workers/download-tracker
npm test
```

`npm test` exercises `/stats`, `/download`, and `/go` with a mock KV and the packed archive. It does not log in to Cloudflare and does not create resources.

`npx wrangler dev` is optional and still local. Do not run `wrangler deploy` from this tree.

Rebuild the archive from the repository root:

```bash
node workers/download-tracker/scripts/pack-archive.mjs
```

Author: Aziel Eliab. Apache-2.0. Forks always allowed.
