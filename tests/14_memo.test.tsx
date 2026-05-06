import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Parent, childRenderCount, resetChildRenderCount } from '../src/14_memo'

it('memoised child does not re-render when parent state changes', async () => {
  resetChildRenderCount()
  const user = userEvent.setup()
  render(<Parent />)
  const before = childRenderCount
  await user.click(screen.getByRole('button', { name: '+' }))
  await user.click(screen.getByRole('button', { name: '+' }))
  // Child should still only have rendered once, total.
  expect(childRenderCount).toBe(before)
})
