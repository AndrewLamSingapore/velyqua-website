import { test, expect } from '@playwright/test';
import { publicOrigin, site } from '../lib/site';

test.describe('Unified navigation (integration)', () => {
  test('public origin configuration rejects unsafe or malformed destinations', () => {
    const fallback = 'https://velyqua.vercel.app';
    for (const value of [undefined, '', '   ']) expect(publicOrigin(value, fallback)).toBe(fallback);
    expect(publicOrigin(' https://app.velyqua.com/ ', fallback)).toBe('https://app.velyqua.com');
    for (const value of ['javascript:alert(1)', 'http://example.com', '/relative', 'https://user:pass@example.com', 'https://example.com/path', 'https://example.com/?x=1', 'https://example.com/#x']) {
      expect(() => publicOrigin(value, fallback)).toThrow();
    }
  });

  test('marketing links to the AI platform', async ({ page }) => {
    await page.goto('/');
    const open = page.locator('a', { hasText: 'Open VELYQUA' }).first();
    await expect(open).toHaveAttribute('href', site.appUrl);
    expect(new URL(site.appUrl).protocol).toBe('https:');
    expect(site.appUrl).not.toBe(site.url);
  });

  test('AI platform returns to marketing', async ({ page }) => {
    test.setTimeout(90000);
    await page.goto(`${site.appUrl}/`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(5000);
    await expect(page.getByText('VELYQUA home', { exact: false }).first()).toBeAttached();
  });
});
