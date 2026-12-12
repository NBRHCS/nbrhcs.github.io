import {defineCollection} from 'astro:content';
import {z} from 'astro/zod';
import {glob} from 'astro/loaders';
const projects=defineCollection({
 loader: glob({pattern:'*/{en,ar}.mdx',base:'./src/content/projects',generateId:({entry})=>entry.replace(/\\/g,'/').replace(/\.mdx$/,'')}),
 schema:({image})=>z.object({
  slug:z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/), title:z.string().min(1), summary:z.string().min(1), locale:z.enum(['en','ar']),
  translationKey:z.string(), status:z.enum(['draft','published']), featured:z.boolean().default(false),
  category:z.string(), tools:z.array(z.string()), coverImage:image().optional(),coverAlt:z.string().optional(),
  repository:z.url({protocol:/^https$/}).optional(),liveDemo:z.url({protocol:/^https$/}).optional(),
  keyFindings:z.array(z.string()).default([]),
  publishedAt:z.coerce.date().optional(),updatedAt:z.coerce.date().optional(),
 }).refine(data=>!data.coverImage||Boolean(data.coverAlt),{message:'A project cover requires meaningful coverAlt.'})
   .refine(data=>data.status!=='published'||Boolean(data.publishedAt),{message:'Published projects require publishedAt.'}),
});
const certifications=defineCollection({
 loader:glob({pattern:'*/certificate.json',base:'./src/content/certifications'}),
 schema:({image})=>z.object({
  name:z.object({en:z.string().min(1),ar:z.string().min(1)}),
  issuer:z.object({en:z.string().min(1),ar:z.string().min(1)}),
  type:z.enum(['professional-certificate','course-completion']),
  issuedAt:z.coerce.date(),
  verificationUrl:z.url({protocol:/^https$/}),
  image:image(),
  imageAlt:z.object({en:z.string().min(1),ar:z.string().min(1)}),
  relatedSkills:z.array(z.string()).default([]),
  verified:z.boolean().default(false),
  status:z.enum(['draft','published']).default('draft'),
 }).refine(data=>data.status!=='published'||data.verified,{message:'A certificate cannot be published before its evidence and verification URL have been reviewed.'}),
});
export const collections={projects,certifications};
