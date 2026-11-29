import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GreetForm } from '../src/22_use_action_state'

it('shows error when submitting empty', async () => {
  const user = userEvent.setup()
  const { container } = render(<GreetForm />)
  await user.click(screen.getByRole('button'))
  await screen.findByText('name required')

  expect(container).toMatchInlineSnapshot(`
    <div>
      <form>
        <input
          name="name"
          type="text"
          value=""
        />
        <button>
          Submit
        </button>
        <p
          data-testid="message"
        />
        <p
          data-testid="error"
        >
          name required
        </p>
        <p
          data-testid="pending"
        >
          idle
        </p>
      </form>
    </div>
  `)
})

it('shows greeting when submitting a name', async () => {
  const user = userEvent.setup()
  const { container } = render(<GreetForm />)
  await user.type(screen.getByRole('textbox'), 'Ada')
  await user.click(screen.getByRole('button'))
  await screen.findByText('hello Ada')

  expect(container).toMatchInlineSnapshot(`
    <div>
      <form>
        <input
          name="name"
          type="text"
          value="Ada"
        />
        <button>
          Submit
        </button>
        <p
          data-testid="message"
        >
          hello Ada
        </p>
        <p
          data-testid="error"
        />
        <p
          data-testid="pending"
        >
          idle
        </p>
      </form>
    </div>
  `)
})
