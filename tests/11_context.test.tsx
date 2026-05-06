import { render, screen } from '@testing-library/react'
import { ThemedApp, ThemedButton } from '../src/11_context'

it('uses the default theme when no provider', () => {
  render(<ThemedButton />)
  expect(screen.getByRole('button')).toHaveAttribute('data-theme', 'light')
})

it('reads the provided theme via the React 19 shorthand', () => {
  render(
    <ThemedApp theme="dark">
      <ThemedButton />
    </ThemedApp>
  )
  expect(screen.getByRole('button')).toHaveAttribute('data-theme', 'dark')
})
