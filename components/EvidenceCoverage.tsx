'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

const labels = ['pH', 'Dissolved oxygen', 'Temperature', 'TDS'] as const;
type Availability = 'recent' | 'stale' | 'missing';
const options: Availability[] = ['recent', 'stale', 'missing'];

export default function EvidenceCoverage() {
  const [records, setRecords] = useState<Availability[]>(['recent', 'recent', 'recent', 'recent']);
  const recent = records.filter(value => value === 'recent').length;
  const stale = records.filter(value => value === 'stale').length;
  const missing = records.filter(value => value === 'missing').length;
  return (
    <section id="evidence-coverage" aria-labelledby="coverage-title" className="scroll-mt-20 py-12 sm:py-20">
      <div className="mx-auto w-full max-w-site px-6 sm:px-10">
        <div className="panel p-6 sm:p-10">
          <p className="font-mono text-xs tracking-widest text-cyan-glow">INTERACTIVE · FICTIONAL RECORDS</p>
          <h2 id="coverage-title" className="mt-3 font-display text-3xl font-semibold text-foam">What changes when evidence is missing?</h2>
          <p className="mt-3 max-w-2xl text-ink/70">Change the availability of four fictional measurements. This local exercise counts recent, stale and missing records. It is not the aquarium care engine, a health score or a definition of safe measurement frequency.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {labels.map((label, index) => (
              <label key={label} className="block rounded-xl border border-line/60 p-4">
                <span className="block font-medium text-foam">{label}</span>
                <select aria-label={label + ' availability'} value={records[index]} onChange={event => {
                  const next = event.target.value as Availability;
                  if (options.includes(next)) setRecords(previous => previous.map((value, i) => i === index ? next : value));
                }} className="mt-2 w-full rounded-lg border border-line bg-deep p-2 text-foam">
                  {options.map(option => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
            ))}
          </div>
          <div role="status" aria-live="polite" className="mt-6 rounded-xl border border-line/60 bg-deep/60 p-4">
            <p className="font-display text-2xl text-cyan-glow">{recent} / 4 recent records</p>
            <p className="mt-2 text-ink/80">{stale} stale · {missing} missing</p>
            <p className="mt-2 text-ink/70">{recent === 4 ? 'All four fictional records are marked recent. This does not establish aquarium safety.' : 'Some fictional evidence is incomplete or stale. Do not treat missing evidence as reassurance.'}</p>
          </div>
          <p className="mt-4 text-sm text-ink/65">Nothing is sent or saved by this exercise. For actual water records and the owning decision rules, open the separate VELYQUA application.</p>
          <a className="mt-4 inline-block rounded-full border border-cyan-glow px-5 py-3 text-cyan-glow" href={site.appUrl}>Open the aquarium application ↗</a>
        </div>
      </div>
    </section>
  );
}
