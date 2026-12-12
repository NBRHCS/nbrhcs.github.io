import {getCollection, type CollectionEntry} from 'astro:content';
import type {Locale} from './urls';

export type Project = CollectionEntry<'projects'>;

/** One publication gate for listings, featured projects and detail routes. */
export async function publishedProjects(locale?: Locale): Promise<Project[]> {
 const entries = await getCollection('projects', ({data}) => data.status === 'published');
 const routes = new Set<string>();
 const translations = new Set<string>();
 for (const {data} of entries) {
  const route = `${data.locale}/${data.slug}`;
  const translation = `${data.locale}/${data.translationKey}`;
  if (routes.has(route) || translations.has(translation)) throw new Error(`Duplicate project route or translation: ${route}`);
  routes.add(route); translations.add(translation);
 }
 for (const {data} of entries) {
  const counterpart = `${data.locale === 'en' ? 'ar' : 'en'}/${data.translationKey}`;
  if (!translations.has(counterpart)) throw new Error(`Publish both translations for ${data.translationKey} before building.`);
 }
 return entries.filter(entry=>!locale || entry.data.locale===locale)
  .sort((a,b)=>(b.data.publishedAt?.getTime() ?? 0)-(a.data.publishedAt?.getTime() ?? 0));
}

export async function projectRoutes(locale: Locale) {
 const all = await publishedProjects();
 return all.filter(project=>project.data.locale===locale).map(project=>({
  params: {slug:project.data.slug},
  props: {project, counterpart: all.find(item=>item.data.locale!==locale && item.data.translationKey===project.data.translationKey)!, translationPath:`projects/${all.find(item=>item.data.locale!==locale && item.data.translationKey===project.data.translationKey)!.data.slug}/`},
 }));
}
