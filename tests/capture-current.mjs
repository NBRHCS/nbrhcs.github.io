import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const destination='docs/previews/1.0.0-rc.2';await mkdir(destination,{recursive:true});
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL});const page=await browser.newPage();const captures=[];
try{
 for(const [name,route] of [['home',''],['projects','projects/'],['datarefiner','projects/datarefiner/'],['about','about/'],['resume','resume/'],['contact','contact/'],['404','404/']])
 for(const locale of ['en','ar'])for(const theme of ['dark','light'])for(const [device,width] of [['desktop',1440],['mobile',390]]){
  const file=name+'-'+locale+'-'+device+'-'+theme+'.png';await page.setViewportSize({width,height:1000});
  await page.goto((process.env.PREVIEW_URL || 'http://127.0.0.1:4321')+'/'+(locale==='ar'?'ar/':'')+(locale==='en'&&route==='404/'?'404.html':route));await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:destination+'/'+file,fullPage:true});captures.push({name,locale,theme,device,file});
 }
 await writeFile(destination+'/README.md','# V1.0.0 Release Candidate — المعاينات النهائية\n\n56 لقطة فعلية من النسخة المبنية: سبع صفحات × لغتان × ثيمان × سطح مكتب وجوال. DataRefiner دراسة حالة مبنية على عرض الفريق الأصلي، وليست بيانات تجريبية.\n\n'+captures.map(c=>'- ['+[c.name,c.locale,c.device,c.theme].join(' · ')+']('+c.file+')').join('\n')+'\n');
 await writeFile(destination+'/index.html','<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>معاينات V1.0.0 RC</title><style>body{background:#201f1c;color:#eae5db;font:16px system-ui;margin:2rem}h1{font-weight:400}nav{display:flex;flex-wrap:wrap;gap:1rem}a{color:inherit}section{margin-block:3rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem}img{width:100%;height:300px;object-fit:cover;object-position:top;border:1px solid #49443c}figure{margin:0}figcaption{padding:.75rem}</style><h1>V1.0.0 Release Candidate</h1><p>الصفحات الفعلية · العربية والإنجليزية · الفاتح والداكن · الجوال وسطح المكتب</p><nav>'+[...new Set(captures.map(c=>c.name))].map(n=>'<a href="#'+n+'">'+n+'</a>').join('')+'</nav>'+[...new Set(captures.map(c=>c.name))].map(n=>'<section id="'+n+'"><h2>'+n+'</h2><div class="grid">'+captures.filter(c=>c.name===n).map(c=>'<figure><a href="'+c.file+'"><img loading="lazy" src="'+c.file+'" alt="'+[c.name,c.locale,c.device,c.theme].join(' ')+'"></a><figcaption>'+[c.locale,c.device,c.theme].join(' · ')+'</figcaption></figure>').join('')+'</div></section>').join('')+'</html>');
 console.log('Saved '+captures.length+' screenshots.');
}finally{await browser.close()}
