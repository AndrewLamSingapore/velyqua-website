import { expect, test } from '@playwright/test';

test('homepage stays usable when WebGL initialization fails', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = new Proxy(original, {
      apply(target, canvas, args) {
        if (args[0].includes('webgl')) {
          document.documentElement.dataset.webglDenied = 'true';
          return null;
        }
        return Reflect.apply(target, canvas, args);
      },
    });
  });
  await page.goto('/');
  const coarse = await page.evaluate(() => matchMedia('(pointer: coarse)').matches);
  const reduced = await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (coarse || reduced) {
    await expect(page.locator('html')).not.toHaveAttribute('data-webgl-denied', 'true');
  } else {
    await expect(page.locator('html')).toHaveAttribute('data-webgl-denied', 'true');
  }
  const backdrop = page.locator('[style*="water-atmosphere.svg"]');
  await expect(backdrop).toBeVisible();
  await expect(backdrop).toHaveCSS('background-image', /water-atmosphere\.svg/);
  const image = await page.request.get('/water-atmosphere.svg');
  expect(image.ok()).toBeTruthy();
  expect(image.headers()['content-type']).toContain('image/svg+xml');
  await expect(page.locator('#aqua-now h2')).toBeVisible();
  const openApp = page.locator('footer').getByRole('link', { name: 'Open VELYQUA' });
  await expect(openApp).toBeVisible();
  await expect(openApp).toHaveAttribute('href', /https:\/\/(velyqua\.vercel\.app|app\.velyqua\.com)/);
  expect(errors).toEqual([]);
});
