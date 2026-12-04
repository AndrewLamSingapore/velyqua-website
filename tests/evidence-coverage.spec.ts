import { test, expect } from '@playwright/test';

test('fictional evidence coverage responds locally to missing and stale records', async ({ page }) => {
  await page.goto('/');
  const lab = page.locator('#evidence-coverage');
  await expect(lab.getByRole('status')).toContainText('4 / 4 recent records');
  await lab.getByLabel('Dissolved oxygen availability').selectOption('missing');
  await lab.getByLabel('Temperature availability').selectOption('stale');
  await expect(lab.getByRole('status')).toContainText('2 / 4 recent records');
  await expect(lab.getByRole('status')).toContainText('1 stale · 1 missing');
  await lab.getByLabel('Dissolved oxygen availability').selectOption('recent');
  await expect(lab.getByRole('status')).toContainText('3 / 4 recent records');
  await expect(lab.getByText('Nothing is sent or saved by this exercise.')).toBeVisible();
});
