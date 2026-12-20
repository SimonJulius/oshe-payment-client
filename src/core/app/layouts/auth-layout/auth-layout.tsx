import { Outlet } from 'react-router-dom'
import AuthHeader from './components/auth-header'
import AuthShowcase, { type AuthShowcaseProps } from './components/auth-showcase'
import './auth-layout.css'

export default function AuthLayout({ showcase }: { showcase: AuthShowcaseProps }) {
  return (
    <div className="auth-layout">
      <div className="auth-art" aria-hidden="true">
        <div className="auth-art__left" />
        <div className="auth-art__right" />
        <div className="auth-art__fold" />
        <div className="auth-art__foreground" />
      </div>
      <AuthHeader />
      <div className="auth-layout__content">
        <AuthShowcase {...showcase} />
        <main className="auth-layout__main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
