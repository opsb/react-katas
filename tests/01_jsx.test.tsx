import { render, screen } from '@testing-library/react'
import { Greeting } from '../src/01_jsx'

it('renders an h1 greeting', () => {
  render(<Greeting />)
  expect(
    screen.getByRole('heading', { level: 1, name: /hello, kata/i })
  ).toBeInTheDocument()
})
