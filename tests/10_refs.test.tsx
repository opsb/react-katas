import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FocusableInput } from '../src/10_refs'

it('focuses the input when the button is clicked', async () => {
  const user = userEvent.setup()
  render(<FocusableInput />)
  const input = screen.getByRole('textbox')
  expect(input).not.toHaveFocus()
  await user.click(screen.getByRole('button', { name: 'Focus' }))
  expect(input).toHaveFocus()
})
