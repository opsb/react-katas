import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Chat } from '../src/24_use_optimistic'

it('shows the optimistic message immediately, replaced after send resolves', async () => {
  const user = userEvent.setup()
  let resolveSend: () => void = () => {}
  const send = () => new Promise<void>((r) => { resolveSend = r })

  const { container } = render(<Chat initial={['hi']} send={send} />)

  await user.type(screen.getByRole('textbox'), 'second')
  await user.click(screen.getByRole('button', { name: 'Send' }))
  await screen.findByText(/second \(sending…\)/)

  expect(container).toMatchInlineSnapshot(`
    <div>
      <form>
        <input
          name="text"
          type="text"
          value=""
        />
        <button>
          Send
        </button>
      </form>
      <ul>
        <li>
          hi
        </li>
        <li>
          second (sending…)
        </li>
      </ul>
    </div>
  `)

  resolveSend()
  await screen.findByText('second')

  expect(container).toMatchInlineSnapshot(`
    <div>
      <form>
        <input
          name="text"
          type="text"
          value=""
        />
        <button>
          Send
        </button>
      </form>
      <ul>
        <li>
          hi
        </li>
        <li>
          second
        </li>
      </ul>
    </div>
  `)
})
