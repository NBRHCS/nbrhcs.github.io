import {getCollection} from 'astro:content';

/** Verification flags record a human evidence review; they do not verify a credential automatically. */
export async function publishedCertifications(){
 return (await getCollection('certifications',({data})=>data.status==='published' && data.verified))
  .sort((a,b)=>b.data.issuedAt.getTime()-a.data.issuedAt.getTime());
}
