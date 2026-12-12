# VELYQUA — Marketing & product site

> 简体中文：[README.zh-CN.md](README.zh-CN.md)

## First-time visitor

This is the public product introduction for VELYQUA, not the aquarium application itself. It explains the care workflow, illustrates evidence coverage and links to the owning application.

[Explore the product](https://velyqua-website.vercel.app/) · [Open the app](https://velyqua.vercel.app/) · [Owning application source](https://github.com/AndrewLamSingapore/velyqua)

**What is established:** The website's illustrations are not live telemetry; tank records and care decisions belong to the separate application.

[Browse the complete portfolio](https://github.com/AndrewLamSingapore#selected-projects).


The cinematic product website for **VELYQUA 维澜** ("Intelligence for Living Water"), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** and **GSAP**. The hero uses original static aquascape artwork instead of continuous WebGL rendering; the unused legacy Three.js component and its dependencies have been retired from active source; the [original implementation](https://github.com/AndrewLamSingapore/velyqua-website/blob/7eb8e7c857f4d5440526fe46ebd78ff1fc902c5b/components/UnderwaterScene.tsx) remains in Git history.

[**Explore VELYQUA**](https://velyqua-website.vercel.app/) · [**Open the aquarium app**](https://velyqua.vercel.app/) · [**Architecture decisions**](https://github.com/AndrewLamSingapore/velyqua/blob/main/docs/ARCHITECTURE_DECISIONS.md) · [**Portfolio and contact**](https://authority-engine-app.vercel.app/velyqua)

The site is grounded in the real product: it presents the shipped capabilities (Aqua Now, Quick Update, Tank Memory, Try a Change) and clearly labels research directions (computer vision, precision aquaculture) rather than presenting plans as products.

This repository is the **marketing surface** of the unified VELYQUA experience. The working aquarium application lives in [`AndrewLamSingapore/velyqua`](https://github.com/AndrewLamSingapore/velyqua) and is reached from this site at `NEXT_PUBLIC_APP_URL`.

## Independent visitor exercise

The homepage includes a browser-local fictional evidence-coverage exercise: change four record availability states, inspect the counts, and understand why missing evidence is not reassurance. This is an educational interaction, not the owning aquarium decision engine or a health assessment. No AI API, account or external backend is needed for the exercise, and no fictional values are saved. To test locally, run `npm ci`, `npm run build`, `npx playwright install chromium`, then `npx playwright test tests/evidence-coverage.spec.ts`. The separate product app owns real records and care decisions. Production acceptance remains separate.

## Public verification pathway

[Portfolio public Trust Centre](https://authority-engine-app.vercel.app/about#trust) · [Dated public browser audit history](https://github.com/AndrewLamSingapore/authority-engine/actions/workflows/live-public-browser-evidence.yml) · [Ecosystem evidence profile](https://github.com/AndrewLamSingapore).

Authority Engine's live browser evidence pipeline captures its public production surface using Chromium and WebKit. Its permanent navigation and recurring checks are tracked in [PR #181](https://github.com/AndrewLamSingapore/authority-engine/pull/181). These links are a shared discovery pathway, not a claim that this repository's latest deployed revision was tested by that pipeline. Inspect the owning project's source, current CI and deployment separately. No private data, runtime authority or product ownership is transferred.

## How it works — public engine and evidence

**VELYQUA public product introduction — accessible cinematic storytelling, clearly labelled illustrative examples and direct app access.**

**Decision/data flow:** Landing route → explanatory components and illustrative graphics → app or enquiry link. The separate app owns tank records and decision logic.

**Inspect the implementation:** [Page](app/(en)/page.tsx), [design tokens](design/tokens.json), [design system](docs/DESIGN-SYSTEM.md), [site links](lib/site.ts).

**Reproduce and understand the limits:** Follow the README build instructions; verify reduced motion and destination links. Animated values are illustrative, not telemetry; no live sensing or custom-domain cutover claimed.

[Public CI history](https://github.com/AndrewLamSingapore/velyqua-website/actions) · [Reviewed source revision](https://github.com/AndrewLamSingapore/velyqua-website/tree/1cf8d6993a765a912339042842e559f3505395ba). Source, CI, deployment and independent outcomes are distinct. Public algorithms and tests are inspectable; private records, secrets and protected runtime contents remain protected. AI-assisted development is not a claim of unaided authorship.

## Run it

Build prerequisites: Node.js 22 and Python 3.10+ (`python3` on PATH). The Python build controller runs the existing Next.js build; use `NEXT_EXPORT=1 npm run build` for static export. Use one build per checkout. If an interrupted export leaves `proxy.ts.static-export-disabled`, inspect it and restore the original `proxy.ts` before retrying; never delete an unreconciled file. Run `npm run test:build-controller` for the isolated lifecycle checks. The Python controller is the sole active build controller; the superseded Node implementation remains recoverable through Git history.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Production build: `npm run build` then `npm run start`.

## Stack

- **Next.js 16** (App Router, React 19, TypeScript strict)
- **Tailwind CSS 3.4** with design tokens in `tailwind.config.ts`
- **GSAP 3** (ScrollTrigger) for scroll reveals, the marquee, sparkline and pipeline animations
- Original optimised WebP aquascape hero, no WebGL required
- **Local system typography** — display, body, monospaced data labels and editorial serif accents; no Google font fetch during build or runtime. Actual typefaces vary by operating system.

## Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://velyqua-website.vercel.app` | Current canonical / OG / sitemap origin |
| `NEXT_PUBLIC_APP_URL` | `https://velyqua.vercel.app` | Current application destination; custom-domain cutover requires separate DNS and auth verification |

| `NEXT_PUBLIC_ENABLE_HOST_ANALYTICS` | unset | Explicit opt-in to hosting-specific Vercel Analytics and Speed Insights; not required for site operation |

All links are centralised in `lib/site.ts`.

After dependency installation, the production build and local visitor exercise must run without internet access. System typography replaces the previous remotely fetched fonts; this intentionally trades exact cross-device typography for portable offline builds. Hosting analytics is disabled by default. Existing design tokens and original artwork are retained.

## Brand & design

- `design/tokens.json` — canonical colour / type / spacing / motion tokens shared with the app.
- `docs/DESIGN-SYSTEM.md` — full art direction and component / motion spec.
- `docs/UNIFICATION.md` — target architecture, technical conflicts and production rollout checklist.
- `docs/SUPABASE-AND-DOMAIN.md` — exact Supabase Auth and DNS steps for `app.velyqua.com`.
- `docs/DEPLOYMENT-REPORT.md` — verified deployment status, outstanding issues and remaining steps.

## Deploy

This repository is already connected to its existing Vercel project at `velyqua-website.vercel.app`. Reuse that project for previews, production releases and rollback; do not create a second project for routine updates. `.github/workflows/ci.yml` runs a build gate on every push and pull request; Dependabot keeps dependencies current.

## Structure

```
app/            layout, page, globals.css, icon
components/     Nav, Hero, Manifesto, Marquee, HowItWorks,
                AquaNow, Vision, Architecture, DigitalTwin, Showcase, Trust,
                Roadmap, CTA, Footer + shared primitives
lib/gsap.ts     single GSAP + ScrollTrigger registration point
lib/site.ts     centralised URLs (app, GitHub, contact) via env
design/         canonical shared design tokens
docs/           design system + unification plan
```

## Design notes

- Deep ocean black / midnight navy / bioluminescent cyan / elegant white.
- Every data surface carries an honesty label (illustrative example, research direction, not live telemetry).
- Reduced-motion preferences suppress decorative reveal and CSS animations; the hero itself is static.
- Accessibility: `:focus-visible` ring, aria labels on icon-only controls, high-contrast text on abyss.

## Current public boundaries

The application supports manual water tests, observations, care history and account-scoped sync. Computer vision, individual-animal histories, physical sensing performance and intervention outcomes remain research and validation goals. Animated values are illustrative. `velyqua.com` and `app.velyqua.com` remain a separate domain plan in these deployment documents; the verified Vercel destinations above remain the public links.

[All repository profiles](https://authority-engine-app.vercel.app/#repositories) · [Application source](https://github.com/AndrewLamSingapore/velyqua) · [Product and deployment evidence](docs/DEPLOYMENT-REPORT.md)

## Cinematic experience standard

[Shared Authority cinematic design standard](https://github.com/AndrewLamSingapore/authority-engine/blob/main/docs/CINEMATIC-STANDARD.md) · [Cinematic showcase source](https://github.com/AndrewLamSingapore/authority-engine/blob/main/src/pages/CinematicShowcase.jsx).

The product introduction is the appropriate surface for underwater imagery, atmospheric depth and visual storytelling. Keep GSAP motion optional and retain the static hero; reintroducing WebGL requires a measured performance and accessibility case. Any future image-led aquarium or sensor scene is illustrative, not evidence of live measurement or commissioned hardware. Maintain the shared app design tokens, mobile layout and direct application access.

<!-- portfolio-cinematic-alignment-20261202 -->
## The wider journey — from experience to possibility

The public cinematic introduction to VELYQUA; the aquarium application owns its data. This is one chapter in Andrew Lam's wider work connecting operations experience, applied AI, scientific curiosity and ongoing cloud engineering learning.

[Follow the cinematic journey](https://authority-engine-app.vercel.app/cinematic) · [Inspect operating evidence](https://authority-engine-app.vercel.app/evidence) · [Explore the complete GitHub portfolio](https://github.com/AndrewLamSingapore) · [Connect on LinkedIn](https://www.linkedin.com/in/lam-teck-sing-andrew-79886719/)

Sky Tablet's Project Genesis and Authority Engine's updated cinematic journey have been merged in source; deployment and independent acceptance remain separate. Each product retains ownership of its source, data, runtime and release gates. No new private integration, commercial availability or verified outcome is implied by this narrative alignment.
<!-- /portfolio-cinematic-alignment-20261202 -->

## 中文产品介绍 · Chinese overview

`/zh-CN` has a dedicated Chinese root layout, metadata, language navigation, translated product/research boundaries, and the same EvidenceCoverage component as English. No analytics is loaded on this route. The original English page and app remain separate. Candidate-only; manual language review, accessibility and mainland carrier verification remain required.


## Technical interview and independent reproduction

[Technical assessment, reproduction exercise and reviewer criteria](TECHNICAL_ASSESSMENT.md). Independent execution and interview results are not yet certified.
