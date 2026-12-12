import type {APIRoute} from 'astro';
import {availablePages} from '../utils/readiness';
import {publishedProjects} from '../utils/projects';
import {localized} from '../utils/urls';
const escape=(value:string)=>value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
export const GET:APIRoute=async({site})=>{
 const routes=(await availablePages()).map(key=>key+'/');
 const projects=await publishedProjects();
 const pairs=[...['',...routes].map(path=>({en:path,ar:path})),...projects.filter(p=>p.data.locale==='en').map(p=>({en:'projects/'+p.data.slug+'/',ar:'projects/'+projects.find(a=>a.data.locale==='ar'&&a.data.translationKey===p.data.translationKey)!.data.slug+'/'}))];
 const rows=pairs.flatMap(pair=>(['en','ar'] as const).map(locale=>'<url><loc>'+escape(new URL(localized(locale,pair[locale]),site).href)+'</loc>'+(['en','ar'] as const).map(other=>'<xhtml:link rel="alternate" hreflang="'+other+'" href="'+escape(new URL(localized(other,pair[other]),site).href)+'"/>').join('')+'</url>')).join('');
 return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+rows+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
