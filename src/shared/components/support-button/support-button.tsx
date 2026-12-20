import { useId, useRef, type ComponentProps } from 'react'
import { useTranslation } from 'react-i18next'
import CustomButton from '../custom-button/custom-button'

type SupportButtonProps = Pick<ComponentProps<typeof CustomButton>, 'children' | 'variant' | 'className' | 'aria-label'>

export default function SupportButton({ children, ...buttonProps }: SupportButtonProps) {
  const { t } = useTranslation('layout')
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  return (
    <>
      <CustomButton {...buttonProps} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        {children}
      </CustomButton>
      <dialog className="support-dialog" ref={dialog} aria-labelledby={titleId}>
        <h2 id={titleId}>{t('help')}</h2>
        <p>{t('helpDescription')}</p>
        <form method="dialog">
          <CustomButton type="submit">{t('close')}</CustomButton>
        </form>
      </dialog>
    </>
  )
}
