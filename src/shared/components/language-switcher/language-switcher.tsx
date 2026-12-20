import { ChevronDown, Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { languages } from '../../i18n'

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation()

  const language = i18n.resolvedLanguage ?? 'en'

  return (
    <label className="language-switcher">
      <Globe aria-hidden />
      <select
        aria-label={t('language')}
        value={language}
        onChange={(event) => void i18n.changeLanguage(event.target.value)}
      >
        {languages.map(({ code, name }) => (
          <option key={code} value={code} lang={code}>{name}</option>
        ))}
      </select>
      <span className="language-switcher__code" aria-hidden="true">{language.toUpperCase()}</span>
      <ChevronDown aria-hidden />
    </label>
  )
}
