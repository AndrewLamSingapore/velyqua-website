import Image from 'next/image';
import aquascape from '../assets/cinematic/aquascape.webp';
import { site } from '@/lib/site';

export default function Hero({ locale = 'en' }: { locale?: 'en' | 'zh-CN' }) {
  const zh = locale === 'zh-CN';
  return (
    <section id="top" className="bg-abyss">
      <div className={`mx-auto grid max-w-site items-center gap-8 px-6 pb-12 sm:px-10 lg:grid-cols-2 lg:gap-12 lg:pb-20 ${zh ? 'pt-12 lg:pt-20' : 'pt-32 lg:pt-36'}`}>
        <div className="min-w-0">
          <p className="eyebrow mb-5">{zh ? '维澜 · 水生环境智能' : 'VELYQUA 维澜 — intelligence for living water'}</p>
          <h1 aria-label={zh ? '洞察微澜，守护水境。' : undefined} className="display text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.08] text-foam">
            {zh ? '洞察微澜，' : 'Living water.'}<span className="block text-cyan-glow">{zh ? '守护水境。' : 'Clearer decisions.'}</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-foam/90 sm:text-lg">
            {zh ? '了解发生了什么。把水质检测、日常观察与照护历史集中记录，用清晰的证据辅助判断。' : 'Track what changes in your aquarium. Organize water tests, observations and care history; see when more information is needed.'}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={site.appUrl} target={zh ? undefined : '_blank'} rel={zh ? undefined : 'noreferrer'} className="inline-flex min-h-14 items-center rounded-full bg-foam px-6 py-3 font-display text-base font-semibold text-abyss">{zh ? '打开维澜应用' : 'Open VELYQUA'}</a>
            <a href="#evidence-coverage" className="inline-flex min-h-14 items-center rounded-full border border-foam/50 px-6 py-3 font-display text-base font-semibold text-foam">{zh ? '体验证据实验' : 'Try the evidence exercise'}</a>
            {!zh && <a href="https://authority-engine-app.vercel.app/#builds" className="inline-flex min-h-11 items-center text-base text-foam underline xl:hidden">Explore the ecosystem</a>}
          </div>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-foam">{zh ? '人工记录优先 · 访客本机记录 · 已配置的版本支持账号同步。' : 'Manual records · No sign-in needed for guest mode · Account sync where configured'}</p>
        </div>
        <figure className="min-w-0">
          <div className="velyqua-hero-art">
            <Image src={aquascape} alt={zh ? '水生景观概念艺术' : 'Conceptual aquascape artwork'} fill priority unoptimized sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[66%_50%]" />
          </div>
          <figcaption className="mt-3 text-sm text-foam/90">{zh ? '概念艺术，不是实时鱼缸影像。' : 'Conceptual aquascape artwork — not a live tank or camera feed.'}</figcaption>
        </figure>
      </div>
      {!zh && <div className="border-y border-line/70 bg-deep">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-px px-6 py-5 sm:grid-cols-3 sm:px-10">
          <div className="py-2"><p className="font-mono text-sm text-cyan-glow">CURRENT WEB PROTOTYPE</p><p className="mt-1 text-sm text-foam">Water tests, observations, care history</p></div>
          <div className="py-2"><p className="font-mono text-sm text-cyan-glow">HUMAN-LED</p><p className="mt-1 text-sm text-foam">Explainable rules and estimates</p></div>
          <div className="py-2"><p className="font-mono text-sm text-amber">RESEARCH DIRECTION</p><p className="mt-1 text-sm text-foam">Sensor fusion and camera-derived behaviour</p></div>
        </div>
      </div>}
    </section>
  );
}
