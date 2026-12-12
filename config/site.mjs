/** Fail closed: indexing requires an explicit public origin and opt-in. */
export function siteSettings(env=process.env){
 const site=new URL(env.SITE_URL || 'http://localhost:4321');
 if(!['http:','https:'].includes(site.protocol)||site.username||site.password||site.search||site.hash||site.pathname!=='/')throw new Error('SITE_URL must be an HTTP(S) origin without a path, credentials, query or fragment.');
 const base=env.BASE_PATH || '/';
 if(!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(base))throw new Error('BASE_PATH must start and end with / and contain safe path segments.');
 const indexing=env.ALLOW_INDEXING==='true';
 if(indexing&&(site.protocol!=='https:'||/^(localhost|127\.|0\.|\[::1\])/.test(site.hostname)||site.hostname.endsWith('.localhost')))throw new Error('Indexing requires a public HTTPS origin.');
 return {site:site.origin,base,indexing};
}
