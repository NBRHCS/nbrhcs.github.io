export type Locale = 'en' | 'ar';
export const withBase = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
export const localized = (locale: Locale, path = '') => withBase(locale==='en' && path==='404/' ? '404.html' : `${locale === 'ar' ? 'ar/' : ''}${path}`);
