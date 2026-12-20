import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import AppRoutes from '../routes'
import '../../shared/i18n'

export default function App() {
  const { i18n } = useTranslation()
  const language = i18n.resolvedLanguage ?? 'en'
  const direction = i18n.dir(language)

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = direction
  }, [language, direction])

  return <AppRoutes />
}
