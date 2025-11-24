import { createI18nServer } from 'next-international/server'
 
export const { getI18n, getScopedI18n, getStaticParams } = createI18nServer({
  en: () => import('./dictionaries/translations/en'),
  pt: () => import('./dictionaries/translations/pt')
})