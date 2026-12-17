import Image from 'next/image';
import aquascape from '@/assets/cinematic/aquascape.webp';
import EvidenceCoverage from '@/components/EvidenceCoverage';
import { site } from '@/lib/site';

const features=[
 ['水质记录','手动记录水质检测结果，集中查看变化。'],
 ['日常观察','记录鱼类表现和照护活动，将观察与检测数据区分。'],
 ['照护历史','保留鱼缸历史，查看已记录的维护与变化。'],
 ['变化预览','使用可解释的算术估计比较假设变化；不替代实际检测或饲养判断。'],
];
const research=[
 ['传感融合','研究方向：结合连续 pH、温度及电导率与参考化学检测，验证是否可更早发现风险。'],
 ['视觉与行为','研究方向：探索摄像头行为分析与个体记录；尚非已发布功能。'],
 ['精准水产养殖','研究方向：验证更大规模的证据驱动监测；不宣称已验证农场效益。'],
];
export default function ChineseHome(){
 return <>
  <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-deep focus:p-4">跳至主要内容</a>
  <header className="border-b border-line bg-deep"><nav aria-label="主要导航" className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-10">
    <a href="/zh-CN" className="text-lg font-semibold text-foam">VELYQUA 维澜</a>
    <div className="flex flex-wrap items-center gap-4 text-sm text-cyan-soft"><a href="#features" className="inline-flex min-h-11 items-center">现有功能</a><a href="#evidence-coverage" className="inline-flex min-h-11 items-center">证据实验</a><a href="#research" className="inline-flex min-h-11 items-center">研究方向</a><a href="https://authority-engine-app.vercel.app/?lang=zh#builds" className="inline-flex min-h-11 items-center text-base">探索生态系统</a><a href="/" lang="en" hrefLang="en" className="inline-flex min-h-11 items-center">English</a></div>
  </nav></header>
  <main id="main" tabIndex={-1}>
   <section className="relative isolate overflow-hidden bg-abyss">
    <div aria-hidden="true" className="velyqua-hero-art"><Image src={aquascape} alt="" fill priority unoptimized sizes="100vw" className="object-cover object-[66%_50%]"/></div><div aria-hidden="true" className="velyqua-hero-shade pointer-events-none absolute inset-0"/>
    <div className="relative mx-auto flex min-h-[540px] max-w-site flex-col justify-end px-5 py-14 sm:px-10 sm:py-24">
     <p className="mb-4 text-sm font-semibold text-cyan-glow">维澜 · 水生环境智能</p>
     <h1 aria-label="洞察微澜，守护水境。" className="max-w-4xl text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-tight text-foam">洞察微澜，<span className="block text-cyan-glow">守护水境。</span></h1>
     <p className="mt-5 max-w-xl text-lg leading-relaxed text-foam">了解发生了什么。把水质检测、日常观察与照护历史集中记录，用清晰的证据辅助判断。</p>
     <div className="mt-7 flex flex-wrap gap-3"><a href={site.appUrl} className="inline-flex min-h-12 items-center rounded-full bg-foam px-6 py-3 font-semibold text-abyss">打开维澜应用</a><a href="#evidence-coverage" className="inline-flex min-h-12 items-center rounded-full border border-cyan-glow bg-abyss/80 px-6 py-3 font-semibold text-cyan-glow">体验证据实验</a></div>
     <p className="mt-5 max-w-xl text-sm text-foam">人工记录优先 · 访客本机记录 · 账号私有同步。背景为概念艺术，不是实时鱼缸影像。</p>
    </div>
   </section>
   <section id="features" className="mx-auto max-w-site scroll-mt-8 px-5 py-16 sm:px-10">
    <p className="text-sm font-semibold text-cyan-glow">当前产品能力</p><h2 className="mt-3 text-3xl font-semibold text-foam">从记录到可解释的判断</h2><p className="mt-3 max-w-2xl text-ink/80">维澜以淡水鱼缸的手动记录为基础。应用界面与实际记录由独立产品维护；此中文介绍不意味着整个应用已经完成中文化。</p>
    <div className="mt-6 grid gap-4 sm:grid-cols-2">{features.map(([title,description])=><article key={title} className="panel p-6"><h3 className="text-xl font-semibold text-foam">{title}</h3><p className="mt-2 text-ink/80">{description}</p></article>)}</div>
   </section>
   <EvidenceCoverage locale="zh-CN"/>
   <section id="research" className="mx-auto max-w-site scroll-mt-8 px-5 py-16 sm:px-10"><p className="text-sm font-semibold text-cyan-glow">证据与研发边界</p><h2 className="mt-3 text-3xl font-semibold text-foam">验证未来的可能性</h2><div className="mt-6 grid gap-4 lg:grid-cols-3">{research.map(([title,description])=><article key={title} className="panel p-6"><p className="text-sm font-semibold text-cyan-soft">尚待验证</p><h3 className="mt-2 text-xl font-semibold text-foam">{title}</h3><p className="mt-2 text-ink/80">{description}</p></article>)}</div><p className="mt-6 text-ink/80">不将传感研究、诊断、动物福利成效或自动干预描述为已经证实的能力。真实检测、动物观察和饲养者判断仍然重要。</p></section>
   <section className="mx-auto max-w-site px-5 pb-16 sm:px-10"><div className="panel p-6 sm:p-10"><h2 className="text-2xl font-semibold text-foam">透明、可验证的技术</h2><p className="mt-3 text-ink/80">证据实验无需外部模型或账号。公开源码可供核查；真实用户数据、凭据与受保护记录不公开。中国大陆的实际网络可达性与服务条件仍需独立验证。</p><div className="mt-4 flex flex-wrap gap-4"><a href={site.appGithub} className="inline-flex min-h-11 items-center text-cyan-glow">应用源码（GitHub）</a><a href={site.github} className="inline-flex min-h-11 items-center text-cyan-glow">网站源码（GitHub）</a><a href={site.contact} className="inline-flex min-h-11 items-center text-cyan-glow">研发合作（现有联系页面）</a></div></div></section>
  </main>
  <footer className="border-t border-line"><div className="mx-auto max-w-site px-5 py-8 text-sm text-ink/80 sm:px-10">VELYQUA 维澜 · 洞察微澜，守护水境。 <a href="/" lang="en" className="ml-3 text-cyan-glow">English</a></div></footer>
 </>;
}
