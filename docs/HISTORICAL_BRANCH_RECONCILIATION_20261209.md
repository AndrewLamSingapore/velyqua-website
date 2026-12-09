# Historical branch reconciliation — 9 December 2026

Baseline: [cea23e8](https://github.com/AndrewLamSingapore/velyqua-website/commit/cea23e87a0968a5682b66afedfdf9ca347142c26). Preserve the qualified static aquascape hero and current Next.js dependencies, not obsolete continuous WebGL. Historical branches are not production authority. No branch was deleted during this audit.

| Branch | Ahead / behind | Disposition / evidence |
|---|---:|---|
| codex/public-presence-2026-11-26 | 1 / 28 | Superseded by current README and public profile #16. |
| codex/webgl-regression | 1 / 26 | WebGL failure test #18; static hero and retired WebGL #33 supersede runtime path. |
| dependabot/npm_and_yarn/postcss-8.5.34 | 1 / 21 | Current package.json already declares ^8.5.34; do not downgrade current lockfile. |
| docs/public-browser-evidence-20261204 | 1 / 16 | #32 permanent public verification pathway in current README; separate actual browser acceptance. |
| feat/velyqua-public-impact-20261203 | 1 / 19 | #30 merged public impact hero. |
| fix/optional-webgl-hero | 1 / 27 | #17 merged fallback; #33 retired unused WebGL. |
| independence/evidence-coverage-20261205 | 0 / 5 | Already ancestor; #34. |
| maintenance/consolidated-dependencies-20261203 | 1 / 18 | #31 merged consolidation; current #33 framework baseline wins. |
| portfolio/cinematic-alignment-20261202 | 1 / 21 | #28 merged cinematic alignment. |
| public-profile-retired-sites-cleanup-20261201 | 1 / 25 | #19 merged retired site cleanup. |
| refactor/retire-unused-webgl-20261204 | 8 / 15 | #33 qualified Next 16 and WebGL retirement; current README and package.json confirm retired implementation. |
| release/aquatic-cinematic-evidence-20261202 | 0 / 22 | Already ancestor; #21. |
| release/cinematic-water-fallback-20261202 | 2 / 23 | #21 static cinematic path and #33 WebGL retirement supersede earlier fallback. |
| security/ci-disclosure-20261202 | 2 / 18 | #27 merged scoped CI and disclosure; do not restore obsolete workflow revisions. |
| transparency/public-engine-guide | 1 / 20 | #29 merged public transparency; current README includes engine and evidence section. |

The historical branches above are not needed for current feature development. Before deleting divergent refs, verify exact remaining deltas against the merged PRs and retain any unique historical content by immutable commit reference. Ancestor-only refs can be removed subject to deployment dependencies. Do not force-push main or reintroduce WebGL.
