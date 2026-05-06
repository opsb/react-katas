import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GreetForm } from '../src/22_use_action_state'

it('shows error when submitting empty', async () => {
  const user = userEvent.setup()
  render(<GreetForm />)
  await user.click(screen.getByRole('button'))
  expect(await screen.findByTestId('error')).toHaveTextContent('name required')
  expect(screen.getByTestId('message')).toHaveTextContent('')
})

it('shows greeting when submitting a name', async () => {
  const user = userEvent.setup()
  render(<GreetForm />)
  await user.type(screen.getByRole('textbox'), 'Ada')
  await user.click(screen.getByRole('button'))
  expect(await screen.findByTestId('message')).toHaveTextContent('hello Ada')
  expect(screen.getByTestId('error')).toHaveTextContent('')
})
