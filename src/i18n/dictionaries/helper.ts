import { defaultLocale, locales } from './locales'

export type Locale = (typeof locales)[number]
export type DictionaryValue = string | { [key: string]: DictionaryValue }
export type Dictionary = {
	[key: string]: DictionaryValue
}
export type DictionaryLoaders = Record<Locale, () => Promise<{ default: Dictionary }>>

const dictionariesLoaders: DictionaryLoaders = {
	[defaultLocale]: async () => import('./translations/pt'),
	en: async () => import('./translations/en'),
};

export { dictionariesLoaders };