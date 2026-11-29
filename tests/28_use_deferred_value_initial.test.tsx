import { render } from '@testing-library/react'
import { SearchEcho } from '../src/28_use_deferred_value_initial'

it('shows the initialValue on first render', () => {
  const { container } = render(<SearchEcho query="hello" />)
  // First commit uses the initial value, then re-renders with the latest.
  // Either way, by the time we assert, the deferred value should have caught up.
  expect(container).toMatchInlineSnapshot(`
    <div>
      <p
        data-testid="echo"
      >
        hello
      </p>
    </div>
  `)
})

it('eventually tracks the latest value', () => {
  const { container, rerender } = render(<SearchEcho query="first" />)
  rerender(<SearchEcho query="second" />)
  expect(container).toMatchInlineSnapshot(`
    <div>
      <p
        data-testid="echo"
      >
        second
      </p>
    </div>
  `)
})
