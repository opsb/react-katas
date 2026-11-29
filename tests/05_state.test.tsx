import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Counter } from '../src/05_state'

it('starts at 0 and increments', async () => {
  const user = userEvent.setup()
  const { container } = render(<Counter />)

  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        Count:
        0
      </p>
      <button>
        +
      </button>
    </div>
  `)

  await user.click(screen.getByRole('button', { name: '+' }))
  await user.click(screen.getByRole('button', { name: '+' }))

  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        Count:
        2
      </p>
      <button>
        +
      </button>
    </div>
  `)
})
