import { useTranslation } from 'react-i18next'
import { AuthCard } from '../../../core/app/layouts'
import SupportButton from '../../../shared/components/support-button/support-button'
import TextDivider from '../../../shared/components/text-divider/text-divider'
import LoginForm from '../components/LoginForm/LoginForm'
import './login.css'

export default function Login() {
  const { t } = useTranslation('auth')

  return (
    <AuthCard
      title={t('title')}
      description={t('description')}
      footer={
        <TextDivider>
          <span className="login-footer__desktop-label">{t('newToOshePay')}</span>
          <span className="login-footer__mobile-label">{t('needAccess')}</span>{' '}
          <SupportButton variant="text">{t('contactAdministrator')}</SupportButton>
        </TextDivider>
      }
    >
      <LoginForm />
    </AuthCard>
  )
}
