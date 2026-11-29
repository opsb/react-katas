import { render } from '@testing-library/react'
import { vi } from 'vitest'
import { ErrorBoundary, Boom } from '../src/15_error_boundary'

it('renders children when no error', () => {
  const { container } = render(
    <ErrorBoundary fallback={<p>fallback</p>}>
      <p>safe</p>
    </ErrorBoundary>
  )
  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        safe
      </p>
    </div>
  `)
})

it('renders fallback when child throws', () => {
  const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
  const { container } = render(
    <ErrorBoundary fallback={<p>caught</p>}>
      <Boom />
    </ErrorBoundary>
  )
  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        caught
      </p>
    </div>
  `)
  spy.mockRestore()
})
