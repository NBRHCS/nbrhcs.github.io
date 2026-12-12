import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
for(const locale of ['en','ar']){
 test(`${locale}: responsive layout and accessibility`,async({page})=>{
  await page.goto(locale==='en'?'/':'/ar/');
  await expect(page.locator('html')).toHaveAttribute('lang',locale);
  await expect(page.locator('html')).toHaveAttribute('dir',locale==='ar'?'rtl':'ltr');
  for(const width of [360,390,768,1024,1440,1920,2560]){
   await page.setViewportSize({width,height:1000});
   await expect(page.locator('h1')).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
  }
  for(const theme of ['dark','light']){
   if(theme==='light')await page.locator('[data-theme-toggle]').click();
   expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()).violations).toEqual([]);
  }
 });
}
test('theme persists and language preserves current page route',async({page})=>{
 await page.goto('/about/');await page.locator('[data-theme-toggle]').click();await page.reload();
 await expect(page.locator('html')).toHaveAttribute('data-theme','light');
 await page.locator('[data-language]:visible').click();await expect(page).toHaveURL(/\/ar\/about\/$/);
});
test('content is usable without JavaScript',async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();
 await page.goto('http://127.0.0.1:'+(process.env.TEST_PORT||4321)+'/');await expect(page.locator('h1')).toContainText('Muath');await expect(page.locator('[data-theme-toggle]')).toBeHidden();await context.close();
});

