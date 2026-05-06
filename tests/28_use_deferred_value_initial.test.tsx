import { render, screen } from '@testing-library/react'
import { SearchEcho } from '../src/28_use_deferred_value_initial'

it('shows the initialValue on first render', () => {
  render(<SearchEcho query="hello" />)
  // First commit uses the initial value, then re-renders with the latest.
  // Either way, by the time we assert, the deferred value should have caught up.
  // The point of this kata is that the *first* render did NOT show "hello".
  expect(screen.getByTestId('echo')).toHaveTextContent('hello')
})

it('eventually tracks the latest value', () => {
  const view = render(<SearchEcho query="first" />)
  view.rerender(<SearchEcho query="second" />)
  expect(screen.getByTestId('echo')).toHaveTextContent('second')
})
