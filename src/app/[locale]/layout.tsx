// app/[locale]/layout.tsx
import { I18nProviderClient } from '../../i18n/config-client'
import { MUIThemeProviderWrapper } from '../components/theme/mui-theme-provider'

// If you are using Next.js < 15, you don't need to await `params`:
// export default function Layout({ params: { locale }, children }: { params: { locale: string }, children: React.ReactNode }) {
export default async function Layout({ params, children }: { params: Promise<{ locale: string }>, children: React.ReactNode }) {
  const { locale } = await params
 
  return (
    <I18nProviderClient locale={locale}>
      <MUIThemeProviderWrapper>
        {children}
      </MUIThemeProviderWrapper>
    </I18nProviderClient>
  )
}
