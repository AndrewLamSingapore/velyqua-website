export default function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-foam ${className}`}>
      <svg viewBox="0 0 100 100" className="h-7 w-7 shrink-0" aria-hidden="true">
        <rect width="100" height="100" rx="8" fill="#fff" />
        <g fill="#101217"><path d="M8 43C24 20 42 14 58 25c14 10 23 14 34 6C78 49 64 51 49 40 34 30 23 33 8 43Z"/><path d="M10 61c14-19 28-23 43-13 15 11 26 11 35 2C77 70 61 75 45 64 31 54 23 55 10 61Z"/></g>
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[14px] font-semibold tracking-[0.24em]">VELYQUA</span>
        <span className="mt-0.5 font-mono text-sm leading-normal tracking-[0.16em] text-cyan-glow/75">维澜</span>
      </span>
    </span>
  );
}
