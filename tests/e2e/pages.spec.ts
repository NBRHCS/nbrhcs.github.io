import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const routes=['projects/','projects/datarefiner/','projects/cyclistic-bike-share-analysis/','about/','resume/','contact/','404/'];
for(const locale of ['en','ar'])test(locale+': all pages, themes, mobile and accessibility',async({page})=>{
 for(const route of routes){
  await page.goto('/'+(locale==='ar'?'ar/':'')+(locale==='en'&&route==='404/'?'404.html':route));
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang',locale);
  for(const width of [320,390,1440]){
   await page.setViewportSize({width,height:1000});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
   for(const theme of ['dark','light']){
    await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
    expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()).violations).toEqual([]);
   }
  }
 }
});
test('mobile navigation keyboard, translation and focus',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/about/');
 const summary=page.locator('.mobile-menu summary');await summary.focus();await page.keyboard.press('Enter');
 await expect(page.locator('.mobile-menu')).toHaveAttribute('open','');
 await page.keyboard.press('Escape');await expect(summary).toBeFocused();
 await expect(page.locator('.mobile-menu')).not.toHaveAttribute('open','');
 await summary.click();await page.locator('.mobile-language').click();await expect(page).toHaveURL(/\/ar\/about\/$/);
});
test('unknown pages and development routes return 404',async({page})=>{
 for(const route of ['/missing-route/','/ar/missing-route/','/design-review/','/ar/design-review/','/project-preview/','/ar/project-preview/']){
  const response=await page.goto(route);expect(response?.status()).toBe(404);await expect(page.locator('h1')).toBeVisible();
 }
});
