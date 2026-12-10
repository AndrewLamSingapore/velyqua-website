import { test, expect } from '@playwright/test';

test('hosted English and Chinese pages enforce fresh script nonces and hydrate', async ({ page, request }) => {
  const violations: string[] = [];
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.exposeFunction('__recordPolicyViolation', (directive: string) => violations.push(directive));
  await page.addInitScript(() => document.addEventListener('securitypolicyviolation', event => {
    if (event.disposition === 'enforce') (window as any).__recordPolicyViolation(event.effectiveDirective);
  }));
  const observed = new Set<string>();
  for (const path of ['/', '/zh-CN']) {
    for (let attempt = 0; attempt < 2; attempt++) {
      const response = await request.get(path);
      expect(response.ok()).toBeTruthy();
      const policy = response.headers()['content-security-policy'];
      expect(policy).toBeTruthy();
      const script = policy.split(';').map(part => part.trim()).find(part => part.startsWith('script-src '))!;
      const match = /'nonce-([^']+)'/.exec(script);
      expect(match).not.toBeNull();
      expect(script).not.toContain("'unsafe-inline'");
      expect(script).not.toContain("'unsafe-eval'");
      expect(policy).toContain("script-src-attr 'none'");
      expect(observed.has(match![1])).toBeFalsy();
      observed.add(match![1]);
      expect(response.headers()['cache-control']).toContain('no-store');
      await response.dispose();
    }
    const navigation = await page.goto(path, { waitUntil: 'load' });
    expect(navigation?.ok()).toBeTruthy();
    const actual = (await navigation!.headerValue('content-security-policy'))!;
    const nonce = /'nonce-([^']+)'/.exec(actual)![1];
    const scripts = await page.locator('script').evaluateAll(nodes => nodes.map(node => ({
      src: node.getAttribute('src'), type: node.getAttribute('type') || '',
      body: node.textContent?.trim().length || 0, nonce: (node as HTMLScriptElement).nonce,
    })));
    const inline = scripts.filter(s => !s.src && s.body && ['', 'text/javascript', 'application/javascript', 'module'].includes(s.type));
    expect(inline.length).toBeGreaterThan(0);
    expect(inline.every(s => s.nonce === nonce)).toBeTruthy();
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', path === '/' ? 'en' : 'zh-CN');
    await page.waitForLoadState('networkidle').catch(() => {});
    expect(violations).toEqual([]);
    expect(errors).toEqual([]);
  }
});


test('translated public pages declare matching canonical and structured discovery data', async ({ page, request }) => {
  for (const path of ['/', '/zh-CN']) {
    await page.goto(path);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBeTruthy();
    const url = new URL(canonical!);
    expect(url.pathname).toBe(path);
    for (const [locale, expectedPath] of [['en','/'], ['zh-CN','/zh-CN']]) {
      const alternate = await page.locator('link[rel="alternate"][hreflang="'+locale+'"]').getAttribute('href');
      expect(alternate).toBeTruthy();
      expect(new URL(alternate!).href).toBe(new URL(expectedPath,url.origin).href);
    }
    const data = await page.locator('script[type="application/ld+json"]').evaluateAll(nodes => nodes.map(node => JSON.parse(node.textContent || '{}')));
    expect(data.some(item => typeof item.url === 'string' && new URL(item.url).href === url.href && item.inLanguage === (path === '/' ? 'en' : 'zh-CN'))).toBeTruthy();
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content','summary_large_image');
    const sitemap = await (await request.get('/sitemap.xml')).text();
    const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).href);
    expect(locations).toContain(url.href);
  }
});
