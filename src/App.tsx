import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { languages } from './i18n'

const brandAssets = `${import.meta.env.BASE_URL}brand/`

export default function App() {
  const { t, i18n } = useTranslation()
  const language = i18n.resolvedLanguage ?? 'en'

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <>
      <header className="border-b border-brand-secondary/20">
        <div className="mx-auto flex min-h-24 max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <img src={`${brandAssets}logo-primary.svg`} alt="OshePay" width="164" height="44" />
          <div className="flex items-center gap-3 text-sm">
            <label htmlFor="language" className="font-medium">{t('language')}</label>
            <select
              id="language"
              value={language}
              onChange={(event) => void i18n.changeLanguage(event.target.value)}
              className="rounded-lg border border-brand-secondary/50 bg-brand-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              {languages.map(({ code, name }) => (
                <option key={code} value={code} lang={code}>{name}</option>
              ))}
            </select>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
        <section
          aria-labelledby="portal-title"
          className="grid overflow-hidden rounded-3xl border border-brand-secondary/20 bg-brand-primary/5 md:grid-cols-[3fr_2fr]"
        >
          <div className="self-center px-7 py-14 sm:px-12 sm:py-20">
            <h1 id="portal-title" className="text-5xl font-bold tracking-tight text-brand-primary sm:text-7xl">
              {t('title')}
            </h1>
            <p className="mt-4 max-w-sm text-lg leading-relaxed sm:text-xl">{t('description')}</p>
          </div>
          <div className="grid place-items-center bg-brand-dark p-10 md:p-12" aria-hidden="true">
            <img src={`${brandAssets}app-icon.svg`} alt="" width="192" height="192" className="h-auto w-32 md:w-48" />
          </div>
        </section>
      </main>
    </>
  )
}
