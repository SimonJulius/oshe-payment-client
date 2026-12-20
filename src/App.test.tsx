import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, expect, it } from 'vitest'
import App from './core/app'
import i18n, { i18nReady } from './shared/i18n'

beforeEach(async () => {
  await i18nReady
  await i18n.changeLanguage('en')
})

function renderApp(path = '/') {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
}

it('renders the login at the portal root', () => {
  renderApp()
  expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeVisible()
  expect(screen.getByRole('textbox', { name: 'Email address' })).toBeRequired()
  expect(screen.getByLabelText('Password', { exact: true })).toBeRequired()
})

it('switches to French, updates the document language, and saves the preference', async () => {
  renderApp()
  await userEvent.setup().selectOptions(screen.getByLabelText('Language'), 'fr')

  expect(screen.getByLabelText('Langue')).toHaveValue('fr')
  expect(screen.getByRole('heading', { name: 'Bon retour' })).toBeVisible()
  expect(document.documentElement).toHaveAttribute('lang', 'fr')
  expect(localStorage.getItem('oshe-pay-language')).toBe('fr')
})

it('opens the direct login route and preserves the password while toggling visibility', async () => {
  renderApp('/login')
  const user = userEvent.setup()
  const password = screen.getByLabelText('Password', { exact: true })

  await user.type(password, 'example-password')
  await user.click(screen.getByRole('button', { name: 'Show password' }))
  expect(password).toHaveAttribute('type', 'text')
  expect(password).toHaveValue('example-password')
  await user.click(screen.getByRole('button', { name: 'Hide password' }))
  expect(password).toHaveAttribute('type', 'password')
})

it('requires credentials and reports availability for sign-in and recovery', async () => {
  renderApp()
  const user = userEvent.setup()
  const submit = screen.getByRole('button', { name: 'Sign in' })
  const status = screen.getByRole('status')

  await user.click(submit)
  expect(status).toBeEmptyDOMElement()
  await user.type(screen.getByRole('textbox', { name: 'Email address' }), 'merchant@example.com')
  await user.type(screen.getByLabelText('Password', { exact: true }), 'example-password')
  const rememberMe = screen.getByRole('checkbox', { name: 'Remember me' })
  await user.click(rememberMe)
  expect(rememberMe).toBeChecked()

  await user.click(submit)
  expect(status).toHaveTextContent('Sign-in is currently unavailable.')
  await user.click(screen.getByRole('button', { name: 'Forgot password?' }))
  expect(status).toHaveTextContent('Password recovery is currently unavailable.')
})

it('switches to Arabic RTL and restores LTR when returning to French', async () => {
  renderApp()
  const user = userEvent.setup()
  await user.selectOptions(screen.getByLabelText('Language'), 'ar')

  expect(document.documentElement).toHaveAttribute('lang', 'ar')
  expect(document.documentElement).toHaveAttribute('dir', 'rtl')
  expect(localStorage.getItem('oshe-pay-language')).toBe('ar')
  expect(screen.getByRole('heading', { name: 'مرحبًا بعودتك' })).toBeVisible()
  expect(screen.getByRole('textbox', { name: 'البريد الإلكتروني' })).toHaveAttribute('dir', 'ltr')
  expect(screen.getByRole('button', { name: 'هل تحتاج إلى مساعدة؟' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'إظهار كلمة المرور' })).toBeVisible()

  await user.selectOptions(screen.getByLabelText('اللغة'), 'fr')

  expect(screen.getByRole('heading', { name: 'Bon retour' })).toBeVisible()
  expect(document.documentElement).toHaveAttribute('dir', 'ltr')
})
