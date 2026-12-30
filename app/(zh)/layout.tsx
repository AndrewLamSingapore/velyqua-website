import type { Metadata } from 'next';
import { connection } from 'next/server';
import '../globals.css';
import { site } from '@/lib/site';

export const metadata: Metadata = {
 metadataBase: new URL(site.url),
 title: '维澜 VELYQUA｜淡水鱼缸照护与研究',
 description: '记录水质检测、日常观察与照护历史，以可解释的规则支持淡水鱼缸管理。明确区分现有功能与传感、视觉和精准水产养殖研究。',
 alternates: {canonical:new URL('/zh-CN',site.url).href, languages:{en:new URL('/',site.url).href, 'zh-CN':new URL('/zh-CN',site.url).href}},
 openGraph:{type:'website',locale:'zh_CN',siteName:'VELYQUA 维澜',title:'维澜 VELYQUA｜淡水鱼缸照护与研究',description:'人工记录优先，证据支持判断。',url:new URL('/zh-CN',site.url).href,images:[{url:'/og.png',width:1200,height:630,alt:'VELYQUA 字标与水纹标志'}]},
 twitter:{card:'summary_large_image',title:'维澜 VELYQUA｜淡水鱼缸照护与研究',description:'人工记录优先，证据支持判断。',images:[new URL('/og.png',site.url).href]},
};
export default async function ChineseLayout({children}:{children:React.ReactNode}){
  if (process.env.NEXT_EXPORT !== '1') await connection();
 return <html lang="zh-CN"><body className="font-body">{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'WebPage',name:'维澜 VELYQUA｜淡水鱼缸照护与研究',url:new URL('/zh-CN',site.url).href,inLanguage:'zh-CN',author:{'@id':'https://authority-engine-app.vercel.app/#andrew-lam','@type':'Person',name:'Andrew Lam',url:'https://authority-engine-app.vercel.app/'},about:{'@id':'https://velyqua.vercel.app/#software','@type':'SoftwareApplication',name:'VELYQUA',applicationCategory:'LifestyleApplication',url:'https://velyqua.vercel.app/'},description:'记录水质检测、日常观察与照护历史，以可解释的规则支持淡水鱼缸管理。'})}} /></body></html>;
}
