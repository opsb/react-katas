import { render, screen, within } from '@testing-library/react'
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
  render(<TodoApp />)
  await user.type(screen.getByRole('textbox'), 'milk')
  await user.click(screen.getByRole('button', { name: 'add' }))
  const item = screen.getByRole('listitem')
  expect(within(item).getByText('milk')).toBeInTheDocument()
  await user.click(within(item).getByRole('button', { name: 'toggle' }))
  expect(within(item).getByRole('button', { name: 'toggle' })).toHaveAttribute('data-done', 'true')
})
