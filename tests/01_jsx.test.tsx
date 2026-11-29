import { render } from '@testing-library/react'
import { Greeting } from '../src/01_jsx'

it('renders an h1 greeting', () => {
  const { container } = render(<Greeting />)
  expect(container).toMatchInlineSnapshot(`
    <div>
      <h1>
        Hello, kata!
      </h1>
    </div>
  `)
})
