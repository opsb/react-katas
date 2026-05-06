import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Toggle } from '../src/appendix_01_render_props'

it('passes state and toggler to the render-prop child', async () => {
  const user = userEvent.setup()
  render(
    <Toggle>
      {({ on, toggle }) => (
        <button onClick={toggle}>{on ? 'on' : 'off'}</button>
      )}
    </Toggle>
  )
  const button = screen.getByRole('button')
  expect(button).toHaveTextContent('off')
  await user.click(button)
  expect(button).toHaveTextContent('on')
})
