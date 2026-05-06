import { render, screen } from '@testing-library/react'
import { List } from '../src/04_lists'

it('renders one li per item', () => {
  render(<List items={['apple', 'banana', 'cherry']} />)
  const items = screen.getAllByRole('listitem')
  expect(items).toHaveLength(3)
  expect(items.map((li) => li.textContent)).toEqual(['apple', 'banana', 'cherry'])
})

it('wraps the items in a ul', () => {
  const { container } = render(<List items={['x']} />)
  expect(container.querySelector('ul')).toBeInTheDocument()
})
