import Image from 'next/image';
import aquascape from '../assets/cinematic/aquascape.webp';
import { site } from '@/lib/site';

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-abyss">
      <div className="relative min-h-[580px] lg:min-h-[680px] flex flex-col justify-center">
        <div className="velyqua-hero-art" aria-hidden="true">
          <Image src={aquascape} alt="" fill priority unoptimized sizes="100vw" className="object-cover object-[66%_50%]" />
        </div>
        <div className="velyqua-hero-shade pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-site px-6 pb-16 pt-32 sm:px-10 lg:py-32">
          <p className="eyebrow mb-5">VELYQUA 维澜 — intelligence for living water</p>
          <h1 className="display max-w-3xl text-[clamp(2.65rem,6vw,5.2rem)] leading-[1.04] text-foam">
            Observe <span className="serif-accent text-glow text-cyan-glow">subtle</span> change.
            <span className="block text-foam/85">Act with clarity.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-foam/90 sm:text-lg">
            Bring water tests, observations and care history together in one private aquarium record. Understand what has changed, what is uncertain and what to investigate next.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={site.appUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-foam px-6 py-3 font-display text-sm font-semibold text-abyss transition hover:bg-cyan-glow">Open VELYQUA</a>
            <a href="#how" className="inline-flex min-h-12 items-center rounded-full border border-foam/50 bg-abyss/60 px-6 py-3 font-display text-sm font-semibold text-foam hover:border-cyan-glow">See how it works</a>
          </div>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-foam/85">Manual-first · Guest records on this device · Private sync with an account</p>
          <p className="mt-3 text-xs text-foam/75">Conceptual aquascape artwork — not a live tank or camera feed.</p>
        </div>
      </div>
      <div className="border-y border-line/70 bg-deep">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-px px-6 py-5 sm:grid-cols-3 sm:px-10">
          <div className="py-2"><p className="font-mono text-xs text-cyan-glow">AVAILABLE TODAY</p><p className="mt-1 text-sm text-foam">Water tests, observations, care history</p></div>
          <div className="py-2"><p className="font-mono text-xs text-cyan-glow">HUMAN-LED</p><p className="mt-1 text-sm text-foam">Explainable rules and estimates</p></div>
          <div className="py-2"><p className="font-mono text-xs text-amber">RESEARCH DIRECTION</p><p className="mt-1 text-sm text-foam">Sensor fusion and camera-derived behaviour</p></div>
        </div>
      </div>
    </section>
  );
}
