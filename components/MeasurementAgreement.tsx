'use client';

import { useState } from 'react';
import fixtures from '@/lib/measurement-agreement.json';

export default function MeasurementAgreement({ locale = 'en' }: { locale?: 'en' | 'zh-CN' }) {
  const zh = locale === 'zh-CN';
  const t = (en: string, cn: string) => zh ? cn : en;
  const [offset, setOffset] = useState(4);
  const [uncertainty, setUncertainty] = useState(1);
  const row = fixtures.find(item => item.offset === offset && item.uncertainty === uncertainty)!;
  return (
    <section id="measurement-agreement" aria-labelledby="agreement-title" className="mt-8 rounded-xl border border-line/60 p-4 sm:p-6">
      <h3 id="agreement-title" className="font-display text-xl font-semibold text-foam">{t('Can two measurements disagree?', '两次测量可能不一致吗？')}</h3>
      <p className="mt-2 text-ink/80">{t('Explore fictional numerical intervals, not real water readings. Change the difference between the readings and the width of the second interval.', '探索虚构数值区间，而非真实水质读数。调整读数差值及第二个区间的宽度。')}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-foam">{t('Reading difference', '读数差值')}
          <select className="mt-2 block min-h-11 w-full rounded-lg border border-line bg-deep p-2" value={offset} onChange={event => { const value = Number(event.target.value); if ([0,2,4].includes(value)) setOffset(value); }}>
            {[0,2,4].map(value => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <label className="block text-foam">{t('Second interval half-width', '第二个区间半宽')}
          <select className="mt-2 block min-h-11 w-full rounded-lg border border-line bg-deep p-2" value={uncertainty} onChange={event => { const value = Number(event.target.value); if ([1,2,3].includes(value)) setUncertainty(value); }}>
            {[1,2,3].map(value => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
      </div>
      <div aria-live="polite" className="mt-4 rounded-lg border border-line/60 p-4">
        <p className="font-medium text-cyan-glow">{row.overlap ? t('Intervals overlap', '区间重叠') : t('Intervals do not overlap', '区间不重叠')}</p>
        <p className="mt-2 text-ink/80">{t('Reference interval', '参考区间')}: [{row.reference.join(', ')}]</p>
        <p className="text-ink/80">{t('Second interval', '第二个区间')}: [{row.comparison.join(', ')}]</p>
        <p className="mt-2 text-ink/80">{row.overlap ? t('Overlap alone does not establish agreement, calibration or safety.', '区间重叠本身不能证明测量一致、校准有效或安全。') : t('Non-overlap invites investigation; it does not identify a faulty instrument.', '区间不重叠提示需要调查，但不能判定哪个仪器有故障。')}</p>
      </div>
      <p className="mt-3 text-sm text-ink/80">{t('Nine generated teaching examples. No confidence level, physical units, animal-care advice or sensor validation is implied. This exercise does not send or save its inputs.', '九个生成的教学示例。不代表置信水平、物理单位、动物照护建议或传感器验证。本练习不会发送或保存输入。')}</p>
    </section>
  );
}
