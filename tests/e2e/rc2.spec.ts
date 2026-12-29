import {test,expect} from '@playwright/test';

for (const slug of ['datarefiner','cyclistic-bike-share-analysis']) for (const width of [390,1440]) test('Translated case study anchors '+slug+' '+width, async ({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width,height:900});
  await page.goto('/projects/'+slug+'/');
  const links=page.locator('.toc a');
  const count=await links.count(); expect(count).toBe(6);
  for (const theme of ['dark','light']){
    if(theme==='light') await page.locator('[data-theme-toggle]').click();
    for(let i=0;i<count;i++){
      await links.nth(i).click();
      for(const lang of ['ar','en']){
        if(width<500) await page.locator('summary').click();
        await page.locator('[data-language]:visible').click();
        await expect(page.locator('html')).toHaveAttribute('lang',lang);
        await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
        await expect(page.locator(':target')).toHaveText((await links.nth(i).innerText()).trim());
        await expect(page.locator(':target')).toBeInViewport();
      }
    }
  }
});

test('404 locale pair and manual email copy',async({page})=>{
 await page.goto('/ar/404/');
 await page.locator('[data-language]:visible').click();
 await expect(page).toHaveURL(/404\.html$/);
 await page.goto('/contact/');
 await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined}));
 await page.locator('[data-copy]').click();
 await expect(page.locator('[role=status]')).toContainText('manually');
 expect(await page.evaluate(()=>getSelection()?.toString())).toContain('@');
});

test('200% text and successful clipboard feedback',async ({page})=>{
 for(const prefix of ['/','/ar/']){
   await page.setViewportSize({width:1280,height:900});
   for(const route of ['','projects/','projects/datarefiner/','projects/cyclistic-bike-share-analysis/','resume/','about/','contact/']){
     await page.goto(prefix+route);
     expect(await page.evaluate(()=>{
       document.documentElement.style.fontSize='200%';
       return document.documentElement.scrollWidth<=innerWidth;
     })).toBeTruthy();
   }
   await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async(text:string)=>document.body.dataset.copied=text}}));
   await page.locator('[data-copy]').click();
   await expect(page.locator('body')).toHaveAttribute('data-copied',/@/);
   await expect(page.locator('[role=status]')).not.toBeEmpty();
 }
});
