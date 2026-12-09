// Next static export has no request-time Proxy support. Preserve the checked-in
// source and omit it only within the explicitly selected export build.
import { rename, stat } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
const isExport = process.env.NEXT_EXPORT === '1';
const source = new URL('../proxy.ts', import.meta.url);
const parked = new URL('../proxy.ts.static-export-disabled', import.meta.url);
let moved = false;
try {
  if (isExport) {
    try { await stat(parked); throw new Error('Stale parked proxy file; inspect before building'); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
    await rename(source, parked);
    moved = true;
  }
  const result = spawnSync(process.execPath, ['node_modules/next/dist/bin/next', 'build'], { stdio: 'inherit', env: process.env });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  if (moved) await rename(parked, source);
}
