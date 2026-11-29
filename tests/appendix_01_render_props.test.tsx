import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Toggle } from '../src/appendix_01_render_props'

it('passes state and toggler to the render-prop child', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <Toggle>
      {({ on, toggle }) => (
        <button onClick={toggle}>{on ? 'on' : 'off'}</button>
      )}
    </Toggle>
  )

  expect(container).toMatchInlineSnapshot(`
    <div>
      <button>
        off
      </button>
    </div>
  `)

  await user.click(screen.getByRole('button'))

  expect(container).toMatchInlineSnapshot(`
    <div>
      <button>
        on
      </button>
    </div>
  `)
})
