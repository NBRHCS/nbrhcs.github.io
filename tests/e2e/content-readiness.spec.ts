import {test,expect} from '@playwright/test';
test('Arabic readability and factual content',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/ar/');
 await expect(page.locator('.career-target')).toContainText('أستهدف');
 const database=page.locator('.skills article').filter({hasText:'قواعد البيانات'});await expect(database).toContainText('SQL');await expect(database).toContainText('MySQL');
 await expect(page.locator('.certifications')).toContainText('Google');await expect(page.locator('.certifications time')).toHaveAttribute('datetime',/2026-12-08/);
 await expect(page.locator('#contact a[href^="mailto:"]')).toHaveAttribute('href','mailto:csmuathalharthi@gmail.com');
 expect(await page.locator('.button').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
 await page.evaluate(()=>document.documentElement.style.fontSize='125%');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await expect(page.locator('.review-note,.work-preview')).toHaveCount(0);
});
test('real project, no unfinished credentials and reviewed resume download',async({page})=>{
 await page.goto('/projects/datarefiner/');await expect(page.locator('main')).toContainText('not benchmarks independently rerun');
 await expect(page.locator('main')).toContainText('My contribution');await expect(page.locator('main')).not.toContainText('Cyclistic');
 await page.goto('/resume/');await expect(page.locator('main')).toContainText('Children’s Hospital');await expect(page.locator('a[download]')).toHaveAttribute('href','/resume/Muath-Alharthi-CV-EN.pdf');
 await page.goto('/contact/');await expect(page.locator('main a[href="https://github.com/NBRHCS"]')).toBeVisible();
});
test('reduced motion and local metadata',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/ar/');
 await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content','noindex,nofollow');
 await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content','ar_SA');
 expect(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)).toBeTruthy();
});

test('Cyclistic bilingual pages, project listing, resume and approved project links',async({page})=>{
 for(const prefix of ['/','/ar/']){
  await page.goto(prefix+'projects/');
  await expect(page.locator('main a[href="'+prefix+'projects/cyclistic-bike-share-analysis/"]').first()).toBeVisible();
  await page.goto(prefix+'projects/cyclistic-bike-share-analysis/');
  await expect(page.locator('main')).toContainText('5,649,082');
  await expect(page.locator('main')).toContainText('36.17%');
  for(const url of ['https://github.com/NBRHCS/Cyclistic-Bike-Share-Analysis','https://github.com/NBRHCS/Cyclistic-Bike-Share-Analysis/blob/main/reports/Cyclistic_Case_Study_Compatible.pdf','https://github.com/NBRHCS/Cyclistic-Bike-Share-Analysis/tree/main/visualizations']) await expect(page.locator('main a[href="'+url+'"]')).toBeVisible();
  await page.goto(prefix+'resume/');
  await expect(page.locator('main a[href^="mailto:"]')).toHaveAttribute('href','mailto:csmuathalharthi@gmail.com');
  const pdf=page.locator('main a[download]');
  const file='/resume/Muath-Alharthi-CV-'+(prefix==='/ar/'?'AR':'EN')+'.pdf';
  await expect(pdf).toHaveAttribute('href',file);
  const response=await page.request.get(file);expect(response.ok()).toBeTruthy();
  expect((await response.body()).subarray(0,5).toString()).toBe('%PDF-');
  await expect(page.locator('main a[href="'+prefix+'projects/cyclistic-bike-share-analysis/"]')).toBeVisible();
 }
});
