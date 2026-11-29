import { render } from '@testing-library/react'
import { Hello } from '../src/02_props'

it('uses the name prop', () => {
  const { container } = render(<Hello name="Ada" />)
  expect(container).toMatchInlineSnapshot(`
    <div>
      <footer>
        <p>
          Hello, Ada!
        </p>
      </footer>
    </div>
  `)
})

it('defaults name to "friend"', () => {
  const { container } = render(<Hello />)
  expect(container).toMatchInlineSnapshot(`
    <div>
      <footer>
        <p>
          Hello, friend!
        </p>
      </footer>
    </div>
  `)
})

it('renders children inside a footer', () => {
  const { container } = render(
    <Hello>
      <span>signed</span>
    </Hello>
  )
  expect(container).toMatchInlineSnapshot(`
    <div>
      <footer>
        <p>
          Hello, friend!
        </p>
        <span>
          signed
        </span>
      </footer>
    </div>
  `)
})
