import { ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export type AuthShowcaseProps = {
  title: string
  description: string
}

export default function AuthShowcase({ title, description }: AuthShowcaseProps) {
  const { t } = useTranslation('layout')

  return (
    <aside className="auth-showcase">
      <p className="auth-showcase__title">{title}</p>
      <p className="auth-showcase__description">{description}</p>
      <p className="auth-showcase__security"><ShieldCheck aria-hidden />{t('security')}</p>
    </aside>
  )
}
