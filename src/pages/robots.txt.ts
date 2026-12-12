import type {APIRoute} from 'astro';
import {withBase} from '../utils/urls';
export const GET:APIRoute=({site})=>{
 const indexing=import.meta.env.ALLOW_INDEXING && !import.meta.env.DEV;
 const body=indexing?'User-agent: *\nAllow: /\nSitemap: '+new URL(withBase('sitemap.xml'),site).href+'\n':'User-agent: *\nDisallow: /\n';
 return new Response(body,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
};
