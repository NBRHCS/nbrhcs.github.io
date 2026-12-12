import {existsSync} from 'node:fs';
import {resolve,sep} from 'node:path';
import {profile} from '../data/profile';
import type {Locale} from './urls';

/** Build-time validation only. No personal data or filesystem APIs enter client JS. */
export function validateProfile(){
 if(profile.email && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(profile.email))throw new Error('Configure a valid public email address.');
 for(const link of profile.social){
  const url=new URL(link.url);
  if(url.protocol!=='https:'||url.username||url.password||!link.label.trim())throw new Error('Social links require reviewed HTTPS URLs and meaningful labels.');
 }
 for(const locale of ['en','ar'] as const)resumeFor(locale);
}
export function resumeFor(locale:Locale){
 const file=profile.resume[locale];if(!file)return null;
 const publicRoot=resolve('public');const target=resolve(publicRoot,file);
 if(!/^[a-zA-Z0-9/_-]+\.pdf$/.test(file)||!target.startsWith(publicRoot+sep)||!existsSync(target))throw new Error('Resume must be an existing PDF inside public/, using a relative safe path.');
 return file;
}
