import {readFile,readdir,access,stat} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import {siteSettings} from '../config/site.mjs';
// SEC-01: exercise the actual Astro-resolved SVGO, including its selector adapter.
const astroRequire=createRequire(import.meta.resolve('astro'));
const {optimize}=await import(pathToFileURL(astroRequire.resolve('svgo')).href);
const sample=optimize('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><style>.shape{fill:red} .group > .hidden{display:none}</style><g class="group"><rect class="shape" width="10" height="10"/><circle class="hidden" cx="5" cy="5" r="1"/></g></svg>',{multipass:true});
assert.match(sample.data,/red|#f00/,'SVG CSS style preserved');
assert.doesNotMatch(sample.data,/<circle/,'Hidden SVG node removed via compound selector');
assert.match(optimize(await readFile('public/favicon.svg','utf8')).data,/^<svg/,'Portfolio favicon optimizes');
const root=resolve('dist');const base=process.env.BASE_PATH||'/';
const settings=siteSettings();
assert.equal(siteSettings({}).indexing,false);
for(const env of [{ALLOW_INDEXING:'true'},{SITE_URL:'https://example.org/x'},{BASE_PATH:'/../'},{SITE_URL:'https://localhost',ALLOW_INDEXING:'true'}])assert.throws(()=>siteSettings(env));
const files=await readdir(root,{recursive:true});const htmlFiles=files.filter(x=>x.endsWith('.html'));let links=0;
for(const name of htmlFiles){
 const html=await readFile(join(root,name),'utf8');
 assert(!/LAYOUT PREVIEW ONLY|Placeholder|QA_CERTIFICATE_ONLY|QA_RENDERED_MDX_ONLY|Local preview ·|astro-dev-toolbar/.test(html),name+' contains unfinished or development content');
 assert(html.includes('property="og:image"')&&html.includes('rel="canonical"'),name+' metadata');
 for(const [,href] of html.matchAll(/href="([^"]*#[^"]+)"/g)){
   if(!href.startsWith('#')&&!href.startsWith(base))continue;
   const [route,hash]=href.split('#');
   const target=route?await readFile(join(root,route.slice(base.length)+(route.endsWith('/')?'index.html':'')),'utf8'):html;
   assert(target.includes(' id="'+decodeURIComponent(hash)+'"'),name+' broken fragment '+href);
 }
 if(settings.indexing)assert(!html.includes('localhost:'),name);
 const is404=name.replaceAll('\\','/').includes('404');
 assert(html.includes('content="'+(settings.indexing&&!is404?'index,follow':'noindex,nofollow')+'"'),name+' indexing');
 for(const match of html.matchAll(/(?:href|src)="([^"#]+)"/g)){
  const url=match[1].replaceAll('&amp;','&');if(/^(https?:|mailto:|data:)/.test(url))continue;
  assert(url.startsWith(base),name+' non-base-aware URL '+url);
  const path=decodeURIComponent(url.slice(base.length).split(/[?#]/)[0]);
  const target=join(root,path.endsWith('/')||path===''?path+'index.html':path);
  assert((await stat(target)).isFile(),url);
  links++;
 }
}
assert(!files.some(x=>/design-review|project-preview|\.map$|\.mdx$|\.env|DataRefiner-Defense/.test(x)));
const sitemap=await readFile(join(root,'sitemap.xml'),'utf8');assert(!/404|design-review|project-preview/.test(sitemap));
assert(sitemap.includes('/ar/projects/datarefiner/'));
for(const prefix of ['', 'ar/']){
 const page=await readFile(join(root,prefix,'projects/cyclistic-bike-share-analysis/index.html'),'utf8');
 assert(page.includes('5,649,082') && page.includes('36.17%'),'Cyclistic verified findings');
 assert(sitemap.includes('/'+prefix+'projects/cyclistic-bike-share-analysis/'));
 for(const url of ['https://github.com/NBRHCS/Cyclistic-Bike-Share-Analysis','https://github.com/NBRHCS/Cyclistic-Bike-Share-Analysis/blob/main/reports/Cyclistic_Case_Study_Compatible.pdf','https://github.com/NBRHCS/Cyclistic-Bike-Share-Analysis/tree/main/visualizations']) assert(page.includes('href="'+url+'"'),'Missing approved Cyclistic link: '+url);
}
for(const name of htmlFiles){ const html=await readFile(join(root,name),'utf8'); assert(!html.toLowerCase().includes('kingwor2016@gmail.com'),'Old email in '+name); }
const robots=await readFile(join(root,'robots.txt'),'utf8');assert(robots.includes(settings.indexing?'Allow: /':'Disallow: /'));
for(const locale of ['en','ar'])await access(join(root,'social','og-'+locale+'.png'));
console.log('PASS: '+htmlFiles.length+' HTML pages, '+links+' local links/assets, metadata, safe indexing configuration, sitemap, robots and clean production output.');
