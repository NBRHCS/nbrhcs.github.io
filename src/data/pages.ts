export const pages = {
 projects: {en:'Projects',ar:'الأعمال',description:{en:'Documented data analytics case studies by Muath Alharthi.',ar:'دراسات حالة موثقة في تحليل البيانات لمعاذ الحارثي.'}},
 about: {en:'About',ar:'نبذة عني',description:{en:'Muath Alharthi’s Computer Science background and Data Analytics focus.',ar:'خلفية معاذ الحارثي في علوم الحاسب واهتمامه بتحليل البيانات.'}},
 resume: {en:'Resume',ar:'السيرة الذاتية',description:{en:'Muath Alharthi’s education, career focus and technologies studied.',ar:'تعليم معاذ الحارثي وتوجهه المهني والتقنيات التي درسها.'}},
 contact: {en:'Contact',ar:'التواصل',description:{en:'Connect with Muath Alharthi about data analytics opportunities and shared knowledge.',ar:'تواصل مع معاذ الحارثي حول فرص تحليل البيانات وتبادل المعرفة.'}},
} as const;
export type PageKey=keyof typeof pages;
