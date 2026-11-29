import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FilterList } from '../src/19_concurrent'

it('filters items as you type', async () => {
  const user = userEvent.setup()
  const { container } = render(<FilterList items={['apple', 'apricot', 'banana']} />)

  expect(container).toMatchInlineSnapshot(`
    <div>
      <input
        type="text"
        value=""
      />
      <p
        data-testid="pending"
      >
        idle
      </p>
      <ul>
        <li>
          apple
        </li>
        <li>
          apricot
        </li>
        <li>
          banana
        </li>
      </ul>
    </div>
  `)

  await user.type(screen.getByRole('textbox'), 'ap')
  await screen.findByText('apple')
  await screen.findByText('apricot')

  expect(container).toMatchInlineSnapshot(`
    <div>
      <input
        type="text"
        value="ap"
      />
      <p
        data-testid="pending"
      >
        idle
      </p>
      <ul>
        <li>
          apple
        </li>
        <li>
          apricot
        </li>
      </ul>
    </div>
  `)
})

it('exposes an isPending indicator', () => {
  const { container } = render(<FilterList items={['x']} />)
  expect(container).toMatchInlineSnapshot(`
    <div>
      <input
        type="text"
        value=""
      />
      <p
        data-testid="pending"
      >
        idle
      </p>
      <ul>
        <li>
          x
        </li>
      </ul>
    </div>
  `)
})
