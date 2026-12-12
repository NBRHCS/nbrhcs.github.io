import {chromium} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
await mkdir('public/social',{recursive:true});
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1});
 for(const locale of ['en','ar']){
  await page.goto('http://127.0.0.1:4321/'+(locale==='ar'?'ar/':''));
  await page.evaluate(locale=>{
   document.documentElement.dataset.theme='dark';
   const logo=document.querySelector('.brand svg').outerHTML;
   document.body.innerHTML='<main style="height:630px;padding:65px 80px;display:flex;flex-direction:column;justify-content:space-between;background:var(--bg);color:var(--text)"><div style="display:flex;justify-content:space-between;align-items:center">'+logo+'<span style="font:18px var(--body);color:var(--muted)">'+(locale==='ar'?'علوم الحاسب / تحليل البيانات':'COMPUTER SCIENCE / DATA ANALYTICS')+'</span></div><div><h1 style="font:400 '+(locale==='ar'?'82':'106')+'px/1.4 var(--display);margin:0">'+(locale==='ar'?'معاذ الحارثي':'Muath Alharthi')+'<span style="color:var(--accent)">.</span></h1><p style="font:24px/1.8 var(--body);color:var(--muted);margin-top:20px">'+(locale==='ar'?'أستهدف مسار محلل بيانات — Data Analyst':'Working toward a Data Analyst role')+'</p></div><div style="border-top:1px solid var(--border);padding-top:24px;font:17px var(--body);color:var(--muted)">'+(locale==='ar'?'وضوح في الفكرة. عناية بالتفاصيل.':'Clarity in thought. Care in detail.')+'</div></main>';
   const svg=document.querySelector('svg');svg.setAttribute('width','70');svg.setAttribute('height','70');
  },locale);
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:'public/social/og-'+locale+'.png'});
 }
}finally{await browser.close()}
