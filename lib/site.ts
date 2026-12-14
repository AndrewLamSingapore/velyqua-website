// Public navigation requires an HTTPS origin, not an arbitrary URL or path.
export function publicOrigin(value: string | undefined, fallback: string): string {
  const configured = value?.trim();
  if (!configured) return fallback;
  const parsed = new URL(configured);
  if (parsed.protocol !== 'https:' || parsed.username || parsed.password ||
      parsed.pathname !== '/' || parsed.search || parsed.hash) {
    throw new Error('Public website and app URLs must be HTTPS origins.');
  }
  return parsed.origin;
}

export const site = {
  name: 'VELYQUA',
  localised: '维澜',
  tagline: 'Intelligence for living water',
  url: publicOrigin(process.env.NEXT_PUBLIC_SITE_URL, 'https://velyqua-website.vercel.app'),
  appUrl: publicOrigin(process.env.NEXT_PUBLIC_APP_URL, 'https://velyqua.vercel.app'),
  github: 'https://github.com/AndrewLamSingapore/velyqua-website',
  appGithub: 'https://github.com/AndrewLamSingapore/velyqua',
  contact: 'https://authority-engine-app.vercel.app/contact?source=velyqua',
  orqevia: 'https://authority-engine-app.vercel.app/orqevia',
  about: 'https://authority-engine-app.vercel.app/about',
} as const;
