import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Chat } from '../src/24_use_optimistic'

it('shows the optimistic message immediately, replaced after send resolves', async () => {
  const user = userEvent.setup()
  let resolveSend: () => void = () => {}
  const send = () => new Promise<void>((r) => { resolveSend = r })

  render(<Chat initial={['hi']} send={send} />)

  await user.type(screen.getByRole('textbox'), 'second')
  await user.click(screen.getByRole('button', { name: 'Send' }))

  expect(await screen.findByText(/second \(sending…\)/)).toBeInTheDocument()

  resolveSend()
  expect(await screen.findByText('second')).toBeInTheDocument()
  expect(screen.queryByText(/sending…/)).not.toBeInTheDocument()
})
