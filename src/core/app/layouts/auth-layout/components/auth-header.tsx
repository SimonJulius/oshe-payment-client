import { MessageCircleQuestionMark } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '../../../../../shared/components/language-switcher/language-switcher'
import SupportButton from '../../../../../shared/components/support-button/support-button'

import AuthWordmark from './auth-wordmark'

export default function AuthHeader() {
  const { t } = useTranslation('layout')

  return (
    <header className="auth-header">
      <img src={`${import.meta.env.BASE_URL}brand/logo-primary.svg`} alt="OshePay" width="820" height="220" />
      <AuthWordmark />
      <div className="auth-header__actions">
        <SupportButton variant="secondary" className="auth-header__help" aria-label={t('help')}>
          <MessageCircleQuestionMark aria-hidden />
          <span>{t('help')}</span>
        </SupportButton>
        <LanguageSwitcher />
      </div>
    </header>
  )
}
