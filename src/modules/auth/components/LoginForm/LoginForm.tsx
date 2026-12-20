import { useState, type FormEvent } from 'react'
import { Mail } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import CustomButton from '../../../../shared/components/custom-button/custom-button'
import CustomCheckbox from '../../../../shared/components/custom-checkbox/custom-checkbox'
import CustomInput from '../../../../shared/components/custom-input/custom-input'
import CustomPasswordInput from '../../../../shared/components/custom-input/custom-password-input'

export default function LoginForm() {
  const { t } = useTranslation('auth')
  const [notice, setNotice] = useState<'signInUnavailable' | 'recoveryUnavailable'>()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('signInUnavailable')
  }

  return (
    <form className="login-form" method="post" onSubmit={handleSubmit}>
      <CustomInput
        label={t('email')}
        name="email"
        type="email"
        dir="ltr"
        autoComplete="username"
        placeholder="name@company.com"
        leadingIcon={<Mail />}
        required
      />
      <CustomPasswordInput
        label={t('password')}
        name="password"
        autoComplete="current-password"
        placeholder={t('passwordPlaceholder')}
        required
      />
      <div className="login-form__options">
        <CustomCheckbox name="rememberMe" label={t('rememberMe')} />
        <CustomButton variant="text" onClick={() => setNotice('recoveryUnavailable')}>
          {t('forgotPassword')}
        </CustomButton>
      </div>
      <CustomButton type="submit">{t('signIn')}</CustomButton>
      <div role="status">{notice && <p className="login-form__notice">{t(notice)}</p>}</div>
    </form>
  )
}
