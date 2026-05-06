import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { NameForm } from '../src/21_actions'

it('runs the form action with FormData', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockResolvedValue(undefined)
  render(<NameForm onSubmit={onSubmit} />)

  await user.type(screen.getByRole('textbox'), 'Ada')
  await user.click(screen.getByRole('button'))

  expect(onSubmit).toHaveBeenCalledWith('Ada')
})
