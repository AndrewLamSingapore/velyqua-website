# Technical assessment and independent reproduction

Repository: `velyqua-website` · Prepared 2026-12-09 · AI-assisted documentation, source/README inspection only; no fresh execution or independent interview certified.

## Technical description

Next.js product introduction with a separate browser-local evidence coverage exercise and links to the owning aquarium application.

## Source and architecture inspection

[Playwright exercise](tests/evidence-coverage.spec.ts); [landing route](app/(en)/page.tsx); [site URLs](lib/site.ts).

Trace inputs, transformations, outputs, state ownership, dependency boundaries and error handling in the linked implementation. Review the owning README for broader architecture and deployment context.

## Clean-environment reproduction exercise

Use a fresh disposable checkout, no owner secrets or production data. Record OS, architecture, tool versions and exact commit before executing. Use the repository's documented tool versions, lockfiles and setup requirements; if unavailable, record the blocker rather than silently substituting.

```sh
git clone https://github.com/AndrewLamSingapore/velyqua-website.git
cd velyqua-website
git rev-parse HEAD
npm ci
npm run build
npx playwright install chromium
npx playwright test tests/evidence-coverage.spec.ts
```

Commands are proposed from existing documentation/manifests, not a report of commands executed by the author of this assessment. Record dependency versions, exit codes, test counts and actual outputs. Do not use live accounts or production services for destructive tests.

## Independent challenge and acceptance criteria

Open the local landing page. The lab starts at 4/4 recent records; select missing dissolved oxygen and stale temperature, expect 2/4, one stale and one missing. Restore oxygen to recent, expect 3/4. Repeat in Chinese, verify document language and no horizontal overflow. Inspect network and browser storage independently to challenge the no-send/no-save assertion.

Pass only the exercised scope if observations match expectations; otherwise record discrepancies and reproduce failures. Preserve sanitized logs or screenshots and link the tested revision.

## Technical interview (suggested 30–45 minutes)

1. Why does evidence coverage measure completeness rather than health?
2. How does the bilingual interface share behavior while preserving language semantics?
3. Why replace continuous WebGL with static art?
4. How would you prove reduced-motion behavior and verify the outbound app destination?

Require a live source walkthrough and a small modification in a disposable checkout; rerun relevant tests and explain the result. Score each answer 0 (unsupported), 1 (partial), or 2 (accurate and evidenced). Record the live exercise separately as pass/fail/not attempted. Do not use an AI-generated answer as proof of personal competence.

## Evidence and limitations

Marketing and synthetic education only; no real telemetry or aquarium care engine. Local Playwright success does not establish production publication.

[Public CI history](https://github.com/AndrewLamSingapore/velyqua-website/actions) is separate from this assessment. Existing CI evidence must be tied to the exact tested revision. Owner self-test, AI-assisted review, independently reproduced code and independently assessed personal competency are distinct.

## Reviewer record (not yet completed)

| Field | Result |
| --- | --- |
| Reviewer and independence | Not recorded |
| Commit / OS / dependency versions | Not recorded |
| Commands / actual outcomes / artifact links | Not executed in this assessment |
| Reproduction verdict | Not assessed |
| Interview score / live modification | Not assessed |
| Authorship and AI assistance disclosure | Confirm with candidate and commit evidence |
| Discrepancies and follow-up | Not assessed |

