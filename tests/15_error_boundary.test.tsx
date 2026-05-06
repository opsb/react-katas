import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import { ErrorBoundary, Boom } from '../src/15_error_boundary'

it('renders children when no error', () => {
  render(
    <ErrorBoundary fallback={<p>fallback</p>}>
      <p>safe</p>
    </ErrorBoundary>
  )
  expect(screen.getByText('safe')).toBeInTheDocument()
})

it('renders fallback when child throws', () => {
  const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
  render(
    <ErrorBoundary fallback={<p>caught</p>}>
      <Boom />
    </ErrorBoundary>
  )
  expect(screen.getByText('caught')).toBeInTheDocument()
  spy.mockRestore()
})
