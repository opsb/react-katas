import { render } from '@testing-library/react'
import { List } from '../src/04_lists'

it('renders one li per item inside a ul', () => {
  const { container } = render(<List items={['apple', 'banana', 'cherry']} />)
  expect(container).toMatchInlineSnapshot(`
    <div>
      <ul>
        <li>
          apple
        </li>
        <li>
          banana
        </li>
        <li>
          cherry
        </li>
      </ul>
    </div>
  `)
})

it('wraps a single item in a ul', () => {
  const { container } = render(<List items={['x']} />)
  expect(container).toMatchInlineSnapshot(`
    <div>
      <ul>
        <li>
          x
        </li>
      </ul>
    </div>
  `)
})
