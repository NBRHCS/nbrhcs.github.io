import {mkdir,writeFile,readFile,rm,readdir,access} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';

const root=resolve('.');
const fixture=join(root,'src/content/projects/qa-pipeline-fixture');
const draft=join(root,'src/content/projects/qa-draft-fixture');
const certificate=join(root,'src/content/certifications/qa-certificate-fixture');
const pendingCertificate=join(root,'src/content/certifications/qa-pending-fixture');
const output=resolve('.astro/content-pipeline-dist');
for(const dir of [fixture,draft,certificate,pendingCertificate,output]){
 try{await access(dir);throw new Error(`Refusing to overwrite existing test path: ${dir}`)}catch(e){if(e.code!=='ENOENT')throw e;}
}
const front=(locale,status,slug)=>`---\nslug: ${slug}\ntitle: "QA fixture — not a real project"\nsummary: "Automated test fixture only."\nlocale: ${locale}\ntranslationKey: ${status==='published'?'qa-pair':'qa-draft'}\nstatus: ${status}\nfeatured: true\ncategory: "QA only"\ntools: [SQL]\npublishedAt: 2030-01-01\nkeyFindings: ["QA_FINDING_ONLY"]\n---\n\n## Method\n\nQA_RENDERED_MDX_ONLY\n`;
try{
 await mkdir(fixture,{recursive:true});await mkdir(draft,{recursive:true});
 await mkdir(certificate,{recursive:true});await mkdir(pendingCertificate,{recursive:true});
 const certData={name:{en:'QA_CERTIFICATE_ONLY',ar:'شهادة اختبار فقط'},issuer:{en:'QA issuer',ar:'جهة اختبار'},type:'professional-certificate',issuedAt:'2026-12-12',verificationUrl:'https://example.org/qa-only',image:'./certificate.png',imageAlt:{en:'QA image only',ar:'صورة اختبار فقط'},relatedSkills:['SQL'],verified:true,status:'published'};
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=','base64');
 await writeFile(join(certificate,'certificate.png'),png);await writeFile(join(pendingCertificate,'certificate.png'),png);
 await writeFile(join(certificate,'certificate.json'),JSON.stringify(certData));
 await writeFile(join(pendingCertificate,'certificate.json'),JSON.stringify({...certData,name:{en:'QA_UNVERIFIED_ONLY',ar:'غير موثقة للاختبار'},verified:false,status:'draft'}));
 await writeFile(join(fixture,'en.mdx'),front('en','published','qa-en'));
 await writeFile(join(fixture,'ar.mdx'),front('ar','published','qa-ar'));
 await writeFile(join(draft,'en.mdx'),front('en','draft','qa-secret-draft'));
 execFileSync(process.execPath,['node_modules/astro/bin/astro.mjs','build','--outDir',output],{cwd:root,env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1',BASE_PATH:'/portfolio/',SITE_URL:'https://example.org',ALLOW_INDEXING:'true'},stdio:'pipe'});
 const en=await readFile(join(output,'projects/qa-en/index.html'),'utf8');
 const ar=await readFile(join(output,'ar/projects/qa-ar/index.html'),'utf8');
 assert(en.includes('QA_RENDERED_MDX_ONLY')&&en.includes('QA_FINDING_ONLY'));
 assert(en.includes('/portfolio/ar/projects/qa-ar/'));
 assert(ar.includes('/portfolio/projects/qa-en/'));
 assert(en.includes('href="#method"'));
 const index=await readFile(join(output,'projects/index.html'),'utf8');assert(index.includes('qa-en'));
 const home=await readFile(join(output,'index.html'),'utf8');assert(home.includes('qa-en'));assert(!home.includes('LAYOUT PREVIEW ONLY'));
 assert(home.includes('QA_CERTIFICATE_ONLY') && home.includes('Professional certificate'));
 const about=await readFile(join(output,'about/index.html'),'utf8');assert(about.includes('QA_CERTIFICATE_ONLY') && about.includes('https://example.org/qa-only'));
 const arabicAbout=await readFile(join(output,'ar/about/index.html'),'utf8');assert(arabicAbout.includes('شهادة اختبار فقط'));
 const files=await readdir(output,{recursive:true});
 assert(!files.some(name=>name.includes('qa-secret-draft')||name.includes('project-preview')||name.includes('design-review')));
 assert(home.includes('index,follow'));assert(!home.includes('noindex,nofollow'));
 assert((await readFile(join(output,'robots.txt'),'utf8')).includes('Sitemap: https://example.org/portfolio/sitemap.xml'));
 assert((await readFile(join(output,'sitemap.xml'),'utf8')).includes('https://example.org/portfolio/ar/projects/qa-ar/'));
 for(const name of files.filter(name=>name.endsWith('.html'))){const html=await readFile(join(output,name),'utf8');assert(!html.includes('qa-secret-draft'));assert(!html.includes('QA_UNVERIFIED_ONLY'));}
 await writeFile(join(pendingCertificate,'certificate.json'),JSON.stringify({...certData,verified:false,status:'published'}));
 let rejected=false;
 try{execFileSync(process.execPath,['node_modules/astro/bin/astro.mjs','build','--outDir',output],{cwd:root,env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'pipe'});}catch(error){rejected=String(error.stdout).includes('cannot be published')||String(error.stderr).includes('cannot be published');}
 assert(rejected,'An unverified published certificate must fail schema validation.');
 console.log('PASS: MDX, featured selection, drafts, translated routes, TOC, base path, certificate image/rendering/localization, hidden pending credentials and rejection of unverified publication.');
}finally{
 // Explicit test-owned paths, checked before creation; never delete user content.
 await rm(fixture,{recursive:true,force:true});await rm(draft,{recursive:true,force:true});await rm(certificate,{recursive:true,force:true});await rm(pendingCertificate,{recursive:true,force:true});await rm(output,{recursive:true,force:true});
}
