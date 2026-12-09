import type { Metadata } from 'next';
import { connection } from 'next/server';
import '../globals.css';
import { site } from '@/lib/site';

export const metadata: Metadata = {
 metadataBase: new URL(site.url),
 title: '维澜 VELYQUA｜洞察微澜，守护水境',
 description: '记录水质检测、日常观察与照护历史，以可解释的规则支持淡水鱼缸管理。明确区分现有功能与传感、视觉和精准水产养殖研究。',
 alternates: {canonical:'/zh-CN', languages:{en:'/', 'zh-CN':'/zh-CN'}},
 openGraph:{type:'website',locale:'zh_CN',siteName:'VELYQUA 维澜',title:'维澜｜洞察微澜，守护水境',description:'人工记录优先，证据支持判断。',url:'/zh-CN',images:[{url:'/og.png',width:1200,height:630,alt:'VELYQUA 维澜'}]},
};
export default async function ChineseLayout({children}:{children:React.ReactNode}){
  if (process.env.NEXT_EXPORT !== '1') await connection();
 return <html lang="zh-CN"><body className="font-body">{children}</body></html>;
}
