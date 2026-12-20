import { useId, type ReactNode } from 'react'

type AuthCardProps = {
  title: string
  description: string
  children: ReactNode
  footer?: ReactNode
}

export default function AuthCard({ title, description, children, footer }: AuthCardProps) {
  const titleId = useId()

  return (
    <section className="auth-card" aria-labelledby={titleId}>
      <header className="auth-card__header">
        <h1 id={titleId}>{title}</h1>
        <p>{description}</p>
      </header>
      {children}
      {footer && <footer className="auth-card__footer">{footer}</footer>}
    </section>
  )
}
