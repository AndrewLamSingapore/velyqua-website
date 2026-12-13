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


test('Chinese overview has a native document language and shared interactive coverage', async ({page})=>{
 await page.goto('/');
 await page.getByRole('link',{name:'简体中文',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('lang','zh-CN');
 await expect(page.getByRole('heading',{name:'洞察微澜，守护水境。'})).toBeVisible();
 const lab=page.locator('#evidence-coverage');
 await expect(lab.getByRole('status')).toContainText('4 / 4 项近期记录');
 await lab.getByLabel('溶解氧记录状态').selectOption('missing');
 await lab.getByLabel('温度记录状态').selectOption('stale');
 await expect(lab.getByRole('status')).toContainText('2 / 4 项近期记录');
 await expect(lab.getByRole('status')).toContainText('1 项过期 · 1 项缺失');
 await lab.getByLabel('溶解氧记录状态').selectOption('recent');
 await expect(lab.getByRole('status')).toContainText('3 / 4 项近期记录');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(2);
 await page.getByRole('navigation',{name:'主要导航'}).getByRole('link',{name:'English',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('lang','en');
});


test('fictional evidence changes remain local and reset on reload', async ({ page }) => {
  await page.goto('/');
  const lab = page.locator('#evidence-coverage');
  await expect(lab.getByRole('status')).toContainText('4 / 4 recent records');

  const snapshot = () => page.evaluate(() => ({
    local: Object.entries(localStorage).sort(),
    session: Object.entries(sessionStorage).sort(),
  }));
  const before = await snapshot();
  const requests: string[] = [];
  page.on('request', request => {
    const type = request.resourceType();
    if (type === 'xhr' || type === 'fetch' || !['GET', 'HEAD'].includes(request.method())) {
      requests.push(type + ':' + request.method() + ':' + new URL(request.url()).origin + new URL(request.url()).pathname);
    }
  });

  await lab.getByLabel('Dissolved oxygen availability').selectOption('missing');
  await lab.getByLabel('Temperature availability').selectOption('stale');
  await expect(lab.getByRole('status')).toContainText('2 / 4 recent records');
  await expect(lab.getByRole('status')).toContainText('1 stale · 1 missing');
  expect(await snapshot()).toEqual(before);
  expect(requests).toEqual([]);

  await page.reload();
  await expect(lab.getByRole('status')).toContainText('4 / 4 recent records');
  expect(await snapshot()).toEqual(before);
});
