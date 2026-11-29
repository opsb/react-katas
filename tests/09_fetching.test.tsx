import { render, screen } from '@testing-library/react'
import { UserList } from '../src/09_fetching'

it('shows loading then a list of users', async () => {
  const fetcher = () => Promise.resolve(['Ada', 'Linus'])
  const { container } = render(<UserList fetcher={fetcher} />)

  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        Loading...
      </p>
    </div>
  `)

  await screen.findByText('Ada')

  expect(container).toMatchInlineSnapshot(`
    <div>
      <ul>
        <li>
          Ada
        </li>
        <li>
          Linus
        </li>
      </ul>
    </div>
  `)
})

it('shows error on rejection', async () => {
  const fetcher = () => Promise.reject(new Error('nope'))
  const { container } = render(<UserList fetcher={fetcher} />)

  await screen.findByText('Error')

  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        Error
      </p>
    </div>
  `)
})
