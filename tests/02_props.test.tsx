import { render, screen } from '@testing-library/react'
import { Hello } from '../src/02_props'

it('uses the name prop', () => {
  render(<Hello name="Ada" />)
  expect(screen.getByText('Hello, Ada!')).toBeInTheDocument()
})

it('defaults name to "friend"', () => {
  render(<Hello />)
  expect(screen.getByText('Hello, friend!')).toBeInTheDocument()
})

it('renders children inside a footer', () => {
  render(
    <Hello>
      <span>signed</span>
    </Hello>
  )
  expect(screen.getByRole('contentinfo')).toHaveTextContent('signed')
})
