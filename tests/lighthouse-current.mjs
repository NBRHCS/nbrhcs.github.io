import lighthouse from 'lighthouse';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';

const destination='docs/lighthouse/1.1.0';
await mkdir(destination,{recursive:true});
const port=Number(process.env.LH_PORT || 9347);
const chrome=await chromium.launch({channel:process.env.CHROME_CHANNEL,executablePath:process.env.CHROME_PATH,args:['--remote-debugging-port='+port]});
const summary=[];
try{
 for(const [name,path,desktop] of [['en-mobile','/',false],['ar-mobile','/ar/',false],['en-desktop','/',true],['ar-desktop','/ar/',true],...['projects','projects/datarefiner','projects/cyclistic-bike-share-analysis','ar/projects/cyclistic-bike-share-analysis','about','resume','contact'].map(route=>[route.replaceAll('/','-'),'/'+route+'/',false])]){
  if(process.env.LH_FILTER && !name.includes(process.env.LH_FILTER))continue;
  const config=desktop?{extends:'lighthouse:default',settings:{formFactor:'desktop',screenEmulation:{mobile:false,width:1440,height:1000,deviceScaleFactor:1,disabled:false},throttling:{rttMs:40,throughputKbps:10240,cpuSlowdownMultiplier:1,requestLatencyMs:0,downloadThroughputKbps:0,uploadThroughputKbps:0}}}:undefined;
  const result=await lighthouse(`${process.env.PREVIEW_URL || 'http://127.0.0.1:4321'}${path}`,{port,output:['json','html'],logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo']},config);
  if(!result || result.lhr.runtimeError)throw new Error(JSON.stringify(result?.lhr.runtimeError));
  await writeFile(`${destination}/${name}.json`,result.report[0]);await writeFile(`${destination}/${name}.html`,result.report[1]);
  const row={name,fetchTime:result.lhr.fetchTime,url:result.lhr.finalDisplayedUrl,scores:Object.fromEntries(Object.entries(result.lhr.categories).map(([key,value])=>[key,Math.round(value.score*100)])),indexing:{score:result.lhr.audits['is-crawlable'].score,explanation:result.lhr.audits['is-crawlable'].details},failedAudits:Object.values(result.lhr.audits).filter(a=>a.score===0&&a.scoreDisplayMode!=='informative').map(a=>({id:a.id,title:a.title}))};
  summary.push(row);console.log(JSON.stringify(row));
 }
 await writeFile(`${destination}/summary.json`,JSON.stringify(summary,null,2));
}finally{await chrome.close();}
