import type { ComponentProps } from 'react'

type CustomButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary' | 'text'
}

export default function CustomButton({
  variant = 'primary', type = 'button', className = '', ...props
}: CustomButtonProps) {
  return <button {...props} type={type} className={`button button--${variant} ${className}`} />
}
