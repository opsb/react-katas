import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Counter } from '../src/05_state'

it('starts at 0 and increments', async () => {
  const user = userEvent.setup()
  render(<Counter />)
  expect(screen.getByText('Count: 0')).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: '+' }))
  await user.click(screen.getByRole('button', { name: '+' }))
  expect(screen.getByText('Count: 2')).toBeInTheDocument()
})
