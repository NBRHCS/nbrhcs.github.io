import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {siteSettings} from '../config/site.mjs';
const {base,site}=siteSettings();
const root='http://127.0.0.1:'+process.env.TEST_PORT+base;
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL});
try{
 const p=await browser.newPage();
 let checks=0;
 for(const lang of ['','ar/']){
   for(const route of ['','projects/','projects/datarefiner/','about/','resume/','contact/',lang?'404/':'404.html','missing/nested/']){
     const r=await p.goto(root+lang+route);
     assert.equal(r.status(),route.includes('missing')?404:200);
     assert(await p.locator('link[rel=canonical]').getAttribute('href')===site+base+(route.includes('missing')?'404.html':lang+route));
     assert(await p.evaluate(()=>document.styleSheets.length>0));
     await p.evaluate(()=>document.fonts.ready);
     if(route==='resume/'){
       const pdf=await p.pdf({format:'A4',preferCSSPageSize:true});
       assert.equal(pdf.toString('latin1').match(/\/Type \/Page\b/g)?.length,1);console.log(lang||'en','A4 pages 1');
     }
     for(const width of [320,360,390,430,768,1024,1280,1440,1920,2560]){
       await p.setViewportSize({width,height:900});
       for(const theme of ['dark','light']){
         const spill=await p.evaluate(t=>{document.documentElement.dataset.theme=t;return document.documentElement.scrollWidth-innerWidth},theme);
         assert(spill<=0,lang+route+' '+width+' '+theme+' overflow '+spill);checks++;
       }
     }
     if(route==='projects/datarefiner/'){
       await p.locator('.toc a').first().click();
       await p.locator('.desktop-language').click();
       assert(p.url().startsWith(root));
       assert.equal(await p.locator(':target').count(),1);
     }
   }
 }
 console.log('PASS',checks,base);
}finally{await browser.close()}