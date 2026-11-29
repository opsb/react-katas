import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { todoReducer, TodoApp } from '../src/12_reducer'

it('reducer adds, toggles, and removes', () => {
  let s = todoReducer([], { type: 'add', text: 'one' })
  expect(s).toHaveLength(1)
  expect(s[0]).toMatchObject({ text: 'one', done: false })

  s = todoReducer(s, { type: 'add', text: 'two' })
  const [first] = s
  s = todoReducer(s, { type: 'toggle', id: first.id })
  expect(s.find((t) => t.id === first.id)?.done).toBe(true)

  s = todoReducer(s, { type: 'remove', id: first.id })
  expect(s.find((t) => t.id === first.id)).toBeUndefined()
})

it('TodoApp adds and toggles via the UI', async () => {
  const user = userEvent.setup()
  const { container } = render(<TodoApp />)

  await user.type(screen.getByRole('textbox'), 'milk')
  await user.click(screen.getByRole('button', { name: 'add' }))

  expect(container).toMatchInlineSnapshot(`
    <div>
      <input
        type="text"
        value=""
      />
      <button>
        add
      </button>
      <ul>
        <li>
          milk
          <button
            data-done="false"
          >
            toggle
          </button>
          <button>
            remove
          </button>
        </li>
      </ul>
    </div>
  `)

  await user.click(screen.getByRole('button', { name: 'toggle' }))

  expect(container).toMatchInlineSnapshot(`
    <div>
      <input
        type="text"
        value=""
      />
      <button>
        add
      </button>
      <ul>
        <li>
          milk
          <button
            data-done="true"
          >
            toggle
          </button>
          <button>
            remove
          </button>
        </li>
      </ul>
    </div>
  `)
})
