import { test, expect } from '@playwright/test';

test.describe('VELYQUA unified marketing site', () => {
  test('loads with correct metadata, single h1 and all sections', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('pageerror', (e) => errors.push(String(e)));

    await page.goto('/');
    await expect(page).toHaveTitle(/VELYQUA/);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);

    for (const href of ['#how', '#aqua-now', '#vision', '#architecture', '#showcase', '#research']) {
      await expect(page.locator(`a[href="${href}"]`).first()).toBeAttached();
    }
    for (const id of ['how', 'aqua-now', 'vision', 'architecture', 'twin', 'showcase', 'research']) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }

    const open = page.locator('a', { hasText: 'Open VELYQUA' }).first();
    await expect(open).toHaveAttribute('href', /https:\/\/(velyqua\.vercel\.app|app\.velyqua\.com)/);

    await page.waitForTimeout(1200);
    const onVercel = /vercel\.app/.test(new URL(page.url()).hostname);
    const tolerated = (t: string) =>
      /\/_vercel\/(insights|speed-insights)\/script\.js/.test(t) ||
      (!onVercel && t === 'Failed to load resource: the server responded with a status of 404 (Not Found)');
    expect(errors.filter((t) => !tolerated(t))).toEqual([]);
  });

  test('has no horizontal overflow', async ({ page }) => {
    await page.goto('/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('exposes SEO and social metadata', async ({ page }) => {
    await page.goto('/');
    for (const sel of [
      'meta[property="og:title"]',
      'meta[property="og:image"]',
      'meta[name="twitter:card"]',
      'link[rel="canonical"]',
      'script[type="application/ld+json"]',
    ]) {
      await expect(page.locator(sel)).toHaveCount(1);
    }
  });

  test('robots.txt and sitemap.xml resolve', async ({ request }) => {
    expect((await request.get('/robots.txt')).ok()).toBeTruthy();
    expect((await request.get('/sitemap.xml')).ok()).toBeTruthy();
  });

  test('navigation links target the app correctly', async ({ page }) => {
    await page.goto('/');
    const link = page.locator('a', { hasText: 'Follow the build' });
    await expect(link).toHaveAttribute('href', /github\.com/);
  });
});

test('public editorial sections remain visible in both languages', async ({ page }) => {
  for (const route of ['/', '/zh-CN']) {
    const response = await page.goto(route);
    expect(response?.ok(), route).toBeTruthy();
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.locator('main details')).toHaveCount(0);
    const concealed = await page.locator('main').evaluate(root => Array.from(root.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,dt,dd,figcaption,label')).filter(el => {
      if (!el.textContent?.trim() || el.closest('svg,.sr-only,.visually-hidden')) return false;
      for (let n: Element | null = el; n; n = n.parentElement) {
        const s = getComputedStyle(n);
        if (n.hasAttribute('hidden') || n.getAttribute('aria-hidden') === 'true' || s.display === 'none' || ['hidden','collapse'].includes(s.visibility) || s.contentVisibility === 'hidden' || Number(s.opacity) === 0) return true;
      }
      return false;
    }).map(el => el.textContent?.trim().slice(0,100)));
    expect(concealed, route).toEqual([]);
  }
});

test('one responsive artwork and real exercise link in each locale', async ({ page }) => {
  for (const route of ['/', '/zh-CN']) {
    await page.goto(route);
    await expect(page.locator('#top h1')).toHaveCount(1);
    await expect(page.locator('#top .velyqua-hero-art img')).toHaveCount(1);
    await expect(page.locator('#top figcaption')).toBeVisible();
    await expect(page.locator('#top a[href="#evidence-coverage"]')).toBeVisible();
    await expect(page.locator('#evidence-coverage')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  }
});


test('fictional nitrogen-incomplete examples do not claim all clear or fabricated confidence', async ({ page }) => {
  await page.goto('/');
  for (const id of ['aqua-now', 'showcase']) {
    const example = page.locator('#' + id);
    await expect(example.getByText('MORE INFORMATION NEEDED', { exact: true })).toBeVisible();
    await expect(example.getByText(/Ammonia, nitrite and nitrate readings are missing/)).toBeVisible();
    await expect(example.getByText('ALL CLEAR', { exact: true })).toHaveCount(0);
  }
  await expect(page.locator('#aqua-now [data-bar]')).toHaveCount(0);
  await expect(page.getByText('CURRENT WEB PROTOTYPE', { exact: true })).toBeVisible();
  await page.goto('/zh-CN');
  await expect(page.getByText('当前网页原型', { exact: true })).toBeVisible();
  await expect(page.getByText(/已配置的版本支持账号同步/)).toBeVisible();
});
