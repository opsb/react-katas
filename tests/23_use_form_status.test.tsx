import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SaveForm } from '../src/23_use_form_status'

it('disables the button while the action is pending', async () => {
  const user = userEvent.setup()
  let resolve: () => void = () => {}
  const onSubmit = () => new Promise<void>((r) => { resolve = r })

  const { container } = render(<SaveForm onSubmit={onSubmit} />)

  expect(container).toMatchInlineSnapshot(`
    <div>
      <form>
        <input
          name="x"
          type="text"
          value=""
        />
        <button
          type="submit"
        >
          Save
        </button>
      </form>
    </div>
  `)

  await user.click(screen.getByRole('button'))
  await screen.findByRole('button', { name: /saving/i })

  expect(container).toMatchInlineSnapshot(`
    <div>
      <form>
        <input
          name="x"
          type="text"
          value=""
        />
        <button
          disabled=""
          type="submit"
        >
          Saving…
        </button>
      </form>
    </div>
  `)

  resolve()
  await screen.findByRole('button', { name: 'Save' })

  expect(container).toMatchInlineSnapshot(`
    <div>
      <form>
        <input
          name="x"
          type="text"
          value=""
        />
        <button
          type="submit"
        >
          Save
        </button>
      </form>
    </div>
  `)
})
