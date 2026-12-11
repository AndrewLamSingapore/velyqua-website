import { test, expect } from '@playwright/test';

test('fictional interval examples expose overlap without declaring safety', async ({ page }) => {
  await page.goto('/');
  const lab = page.locator('#measurement-agreement');
  await expect(lab.getByText('Intervals do not overlap', { exact: true })).toBeVisible();
  await expect(lab.getByText('Second interval: [13, 15]', { exact: true })).toBeVisible();
  await lab.getByLabel('Second interval half-width').selectOption('3');
  await expect(lab.getByText('Intervals overlap', { exact: true })).toBeVisible();
  await expect(lab.getByText('Overlap alone does not establish agreement, calibration or safety.', { exact: true })).toBeVisible();
  await lab.getByLabel('Reading difference').selectOption('0');
  await expect(lab.getByText('Second interval: [7, 13]', { exact: true })).toBeVisible();
});

test('Chinese science exercise uses the same fictional examples', async ({ page }) => {
  await page.goto('/zh-CN');
  const lab = page.locator('#measurement-agreement');
  await expect(lab.getByText('区间不重叠', { exact: true })).toBeVisible();
  await lab.getByLabel('第二个区间半宽').selectOption('3');
  await expect(lab.getByText('区间重叠', { exact: true })).toBeVisible();
  await expect(lab.getByText('区间重叠本身不能证明测量一致、校准有效或安全。', { exact: true })).toBeVisible();
});
