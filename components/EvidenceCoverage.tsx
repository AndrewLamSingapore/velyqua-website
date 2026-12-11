'use client';

import { useState } from 'react';
import { site } from '@/lib/site';
import MeasurementAgreement from './MeasurementAgreement';

const labels = ['pH', 'Dissolved oxygen', 'Temperature', 'TDS'] as const;
type Availability = 'recent' | 'stale' | 'missing';
const options: Availability[] = ['recent', 'stale', 'missing'];

export default function EvidenceCoverage({ locale = 'en' }: { locale?: 'en' | 'zh-CN' }) {
  const zh = locale === 'zh-CN';
  const t = (en: string, cn: string) => zh ? cn : en;
  const names = ['pH（酸碱度）','溶解氧','温度','总溶解固体（TDS）'];
  const optionNames: Record<Availability,string> = {recent:'近期',stale:'过期',missing:'缺失'};
  const [records, setRecords] = useState<Availability[]>(['recent', 'recent', 'recent', 'recent']);
  const recent = records.filter(value => value === 'recent').length;
  const stale = records.filter(value => value === 'stale').length;
  const missing = records.filter(value => value === 'missing').length;
  return (
    <section id="evidence-coverage" aria-labelledby="coverage-title" className="scroll-mt-20 py-12 sm:py-20">
      <div className="mx-auto w-full max-w-site px-6 sm:px-10">
        <div className="panel p-6 sm:p-10">
          <p className="font-mono text-xs tracking-widest text-cyan-glow">{t("INTERACTIVE · FICTIONAL RECORDS","互动实验 · 虚构记录")}</p>
          <h2 id="coverage-title" className="mt-3 font-display text-3xl font-semibold text-foam">{t("What changes when evidence is missing?","缺少检测证据时，判断会发生什么变化？")}</h2>
          <p className="mt-3 max-w-2xl text-ink/70">{t("Change the availability of four fictional measurements. This local exercise counts recent, stale and missing records. It is not the aquarium care engine, a health score or a definition of safe measurement frequency.","调整四项虚构检测记录的可用状态。本地练习统计近期、过期和缺失记录，并非鱼缸照护引擎、健康评分或安全检测频率标准。")}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {labels.map((label, index) => (
              <label key={label} className="block rounded-xl border border-line/60 p-4">
                <span className="block font-medium text-foam">{zh ? names[index] : label}</span>
                <select aria-label={zh ? names[index] + '记录状态' : label + ' availability'} value={records[index]} onChange={event => {
                  const next = event.target.value as Availability;
                  if (options.includes(next)) setRecords(previous => previous.map((value, i) => i === index ? next : value));
                }} className="mt-2 min-h-11 w-full rounded-lg border border-line bg-deep p-2 text-foam">
                  {options.map(option => <option key={option} value={option}>{zh ? optionNames[option] : option}</option>)}
                </select>
              </label>
            ))}
          </div>
          <div role="status" aria-live="polite" className="mt-6 rounded-xl border border-line/60 bg-deep/60 p-4">
            <p className="font-display text-2xl text-cyan-glow">{recent} / 4 {t('recent records','项近期记录')}</p>
            <p className="mt-2 text-ink/80">{stale} {t('stale','项过期')} · {missing} {t('missing','项缺失')}</p>
            <p className="mt-2 text-ink/70">{recent === 4 ? t('All four fictional records are marked recent. This does not establish aquarium safety.','四项虚构记录均标记为近期，但这不能证明鱼缸安全。') : t('Some fictional evidence is incomplete or stale. Do not treat missing evidence as reassurance.','部分虚构证据缺失或过期。不能把缺少证据视为安全保证。')}</p>
          </div>
          <p className="mt-4 text-sm text-ink/65">{t("Nothing is sent or saved by this exercise. For actual water records and the owning decision rules, open the separate VELYQUA application.","本练习不会发送或保存记录。真实水质记录和照护规则请使用独立的维澜应用。")}</p>
          <a className="mt-4 inline-block rounded-full border border-cyan-glow px-5 py-3 text-cyan-glow" href={site.appUrl}>{t("Open the aquarium application ↗","打开维澜应用（现有界面）↗")}</a>
          <MeasurementAgreement locale={locale} />
        </div>
      </div>
    </section>
  );
}
