import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SaveForm } from '../src/23_use_form_status'

it('disables the button while the action is pending', async () => {
  const user = userEvent.setup()
  let resolve: () => void = () => {}
  const onSubmit = () => new Promise<void>((r) => { resolve = r })

  render(<SaveForm onSubmit={onSubmit} />)
  const button = screen.getByRole('button')
  expect(button).not.toBeDisabled()
  expect(button).toHaveTextContent('Save')

  await user.click(button)
  expect(await screen.findByRole('button', { name: /saving/i })).toBeDisabled()

  resolve()
  // Once the action settles the button returns to its idle state.
  expect(await screen.findByRole('button', { name: 'Save' })).not.toBeDisabled()
})
