import { useId, type ComponentProps, type ReactNode } from 'react'

type CustomInputProps = ComponentProps<'input'> & {
  label: string
  leadingIcon?: ReactNode
  trailingAction?: ReactNode
  error?: string
}

export default function CustomInput({
  label, leadingIcon, trailingAction, error, id, className, ...props
}: CustomInputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`
  const description = [props['aria-describedby'], error && errorId].filter(Boolean).join(' ')

  return (
    <div className="field">
      <label htmlFor={inputId}>{label}</label>
      <div className="field__control">
        {leadingIcon && <span className="field__icon" aria-hidden="true">{leadingIcon}</span>}
        <input
          {...props}
          id={inputId}
          className={className}
          aria-invalid={error ? true : props['aria-invalid']}
          aria-describedby={description || undefined}
        />
        {trailingAction}
      </div>
      {error && <p id={errorId} className="field__error">{error}</p>}
    </div>
  )
}
