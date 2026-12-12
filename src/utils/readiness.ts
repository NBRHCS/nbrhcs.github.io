import {profile} from '../data/profile';
import {publishedProjects} from './projects';
import {pages,type PageKey} from '../data/pages';
export const hasContact=Boolean(profile.email || profile.social.length);
export async function availablePages():Promise<PageKey[]>{
 const hasProjects=(await publishedProjects()).length>0;
 return (Object.keys(pages) as PageKey[]).filter(key=>key==='projects'?hasProjects:key==='contact'?hasContact:true);
}
