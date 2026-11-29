import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Profile } from '../src/07_controlled_inputs'

it('echoes name, agreed, color', async () => {
  const user = userEvent.setup()
  const { container } = render(<Profile />)

  expect(container).toMatchInlineSnapshot(`
    <div>
      <input
        type="text"
        value=""
      />
      <input
        type="checkbox"
      />
      <select>
        <option
          value="red"
        >
          red
        </option>
        <option
          value="green"
        >
          green
        </option>
        <option
          value="blue"
        >
          blue
        </option>
      </select>
      <p
        data-testid="echo"
      >
         | no | red
      </p>
    </div>
  `)

  await user.type(screen.getByRole('textbox'), 'Ada')
  await user.click(screen.getByRole('checkbox'))
  await user.selectOptions(screen.getByRole('combobox'), 'green')

  expect(container).toMatchInlineSnapshot(`
    <div>
      <input
        type="text"
        value="Ada"
      />
      <input
        type="checkbox"
      />
      <select>
        <option
          value="red"
        >
          red
        </option>
        <option
          value="green"
        >
          green
        </option>
        <option
          value="blue"
        >
          blue
        </option>
      </select>
      <p
        data-testid="echo"
      >
        Ada | yes | green
      </p>
    </div>
  `)
})
