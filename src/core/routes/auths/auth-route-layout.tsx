import { useTranslation } from 'react-i18next'
import { AuthLayout } from '../../app/layouts'

export default function AuthRouteLayout() {
  const { t } = useTranslation('auth')

  return <AuthLayout showcase={{ title: t('showcaseTitle'), description: t('showcaseDescription') }} />
}
