import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it } from 'vitest'
import App from './App'
import i18n, { i18nReady } from './i18n'

beforeEach(async () => {
  await i18nReady
  await i18n.changeLanguage('en')
})

it('renders the English portal shell', () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: 'OshePay' })).toBeVisible()
  expect(screen.getByText('Merchant and back-office portal')).toBeVisible()
})

it('switches to French, updates the document language, and saves the preference', async () => {
  render(<App />)
  await userEvent.setup().selectOptions(screen.getByLabelText('Language'), 'fr')

  expect(screen.getByLabelText('Langue')).toHaveValue('fr')
  expect(screen.getByText('Portail marchand et espace d’administration')).toBeVisible()
  expect(document.documentElement).toHaveAttribute('lang', 'fr')
  expect(localStorage.getItem('oshe-pay-language')).toBe('fr')
})
