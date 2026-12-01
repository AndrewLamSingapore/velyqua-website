import { expect, test } from '@playwright/test';

test('artwork-led homepage works without requesting WebGL', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = new Proxy(original, {
      apply(target, canvas, args) {
        if (String(args[0]).includes('webgl')) {
          document.documentElement.dataset.webglDenied = 'true';
          return null;
        }
        return Reflect.apply(target, canvas, args);
      },
    });
  });
  await page.goto('/');
  await expect(page.locator('#top h1')).toBeVisible();
  const art = page.locator('.velyqua-hero-art img');
  await expect(art).toHaveCount(1);
  await expect.poll(() => art.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  await expect(page.locator('html')).not.toHaveAttribute('data-webgl-denied', 'true');
  await expect(page.locator('#top')).toContainText('not a live tank or camera feed');
  await expect(page.locator('#aqua-now h2')).toBeVisible();
  await expect(page.locator('#twin')).toContainText('does not run the app');
  const openApp = page.locator('footer').getByRole('link', { name: 'Open VELYQUA' });
  await expect(openApp).toBeVisible();
  await expect(openApp).toHaveAttribute('href', /https:\/\/(velyqua\.vercel\.app|app\.velyqua\.com)/);
  expect(errors).toEqual([]);
});
