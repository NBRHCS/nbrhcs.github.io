import {chromium} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
const browser=await chromium.launch();
const page=await browser.newPage();
await mkdir('docs/previews',{recursive:true});
for(const [name,path,width,theme] of [['refined-desktop-dark','/',1440,'dark'],['refined-mobile-dark','/',390,'dark'],['refined-arabic-mobile','/ar/',390,'dark'],['refined-desktop-light','/',1440,'light'],['approved-identity','/design-review/',1440,'dark'],['projects-index','/projects/',1440,'dark'],['project-template','/project-preview/',1440,'dark'],['about-arabic-mobile','/ar/about/',390,'dark'],['resume-light','/resume/',1440,'light'],['contact-mobile','/ar/contact/',390,'light']]){
 await page.setViewportSize({width,height:1000});await page.goto(`http://127.0.0.1:4321${path}`);
 await page.evaluate(theme=>{document.documentElement.dataset.theme=theme},theme);await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:`docs/previews/${name}.png`,fullPage:true});
}
await browser.close();

