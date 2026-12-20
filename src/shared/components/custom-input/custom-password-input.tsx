import { useState, type ComponentProps } from 'react'
import { Eye, EyeOff, Lock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import CustomInput from './custom-input'

type PasswordProps = Omit<ComponentProps<typeof CustomInput>, 'type' | 'leadingIcon' | 'trailingAction'>

export default function CustomPasswordInput(props: PasswordProps) {
  const [visible, setVisible] = useState(false)
  const { t } = useTranslation()

  return (
    <CustomInput
      {...props}
      type={visible ? 'text' : 'password'}
      leadingIcon={<Lock />}
      trailingAction={
        <button
          className="field__action"
          type="button"
          aria-label={t(visible ? 'hidePassword' : 'showPassword')}
          onClick={() => setVisible(!visible)}
        >
          {visible ? <Eye aria-hidden /> : <EyeOff aria-hidden />}
        </button>
      }
    />
  )
}
