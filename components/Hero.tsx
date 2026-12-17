import Image from 'next/image';
import aquascape from '../assets/cinematic/aquascape.webp';
import { site } from '@/lib/site';

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-abyss">
      <div className="relative min-h-[max(560px,76svh)] lg:min-h-[max(680px,82svh)] flex flex-col justify-end">
        <div className="velyqua-hero-art" aria-hidden="true">
          <Image src={aquascape} alt="" fill priority unoptimized sizes="100vw" className="object-cover object-[66%_50%]" />
        </div>
        <div className="velyqua-hero-shade pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-site px-6 pb-12 pt-32 sm:px-10 lg:pb-24 lg:pt-36">
          <p className="eyebrow mb-5">VELYQUA 维澜 — intelligence for living water</p>
          <h1 className="display max-w-4xl text-[clamp(3.1rem,8vw,7.2rem)] leading-[0.98] text-foam">
            Living water.<span className="block serif-accent text-cyan-glow">Clearer decisions.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-foam/90 sm:text-lg">
            Track what changes in your aquarium. Keep water tests, observations and care history together on your device.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={site.appUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center rounded-full bg-foam px-7 py-3 font-display text-base font-semibold text-abyss transition hover:bg-cyan-glow">Open VELYQUA</a>
            <a href="#how" className="inline-flex min-h-14 items-center rounded-full border border-foam/50 bg-abyss/60 px-6 py-3 font-display text-base font-semibold text-foam hover:border-cyan-glow">See how it works</a>
            <a href="https://authority-engine-app.vercel.app/#builds" className="inline-flex min-h-14 items-center rounded-full border border-foam/50 bg-abyss/80 px-6 py-3 text-base font-semibold text-foam hover:border-cyan-glow xl:hidden">Explore the ecosystem</a>
          </div>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-foam">Manual records · No sign-in needed for guest mode · Account sync where configured</p>
          <p className="mt-3 text-sm text-foam/90">Conceptual aquascape artwork — not a live tank or camera feed.</p>
        </div>
      </div>
      <div className="border-y border-line/70 bg-deep">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-px px-6 py-5 sm:grid-cols-3 sm:px-10">
          <div className="py-2"><p className="font-mono text-sm text-cyan-glow">AVAILABLE TODAY</p><p className="mt-1 text-sm text-foam">Water tests, observations, care history</p></div>
          <div className="py-2"><p className="font-mono text-sm text-cyan-glow">HUMAN-LED</p><p className="mt-1 text-sm text-foam">Explainable rules and estimates</p></div>
          <div className="py-2"><p className="font-mono text-sm text-amber">RESEARCH DIRECTION</p><p className="mt-1 text-sm text-foam">Sensor fusion and camera-derived behaviour</p></div>
        </div>
      </div>
    </section>
  );
}
