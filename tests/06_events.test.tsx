import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { ColorPicker } from '../src/06_events'

it('calls onPick with the chosen color', async () => {
  const user = userEvent.setup()
  const onPick = vi.fn()
  render(<ColorPicker onPick={onPick} />)
  await user.click(screen.getByRole('button', { name: 'red' }))
  await user.click(screen.getByRole('button', { name: 'blue' }))
  expect(onPick).toHaveBeenNthCalledWith(1, 'red')
  expect(onPick).toHaveBeenNthCalledWith(2, 'blue')
})
