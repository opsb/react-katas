import { render } from '@testing-library/react'
import { Banner } from '../src/03_conditional'

it('greets logged-in users', () => {
  const { container } = render(<Banner isLoggedIn={true} isAdmin={false} />)
  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        Welcome back!
      </p>
    </div>
  `)
})

it('prompts logged-out users', () => {
  const { container } = render(<Banner isLoggedIn={false} isAdmin={false} />)
  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        Please sign in
      </p>
    </div>
  `)
})

it('shows admin tools only for admins', () => {
  const { container } = render(<Banner isLoggedIn={true} isAdmin={true} />)
  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        Welcome back!
      </p>
      <p>
        Admin tools
      </p>
    </div>
  `)
})
