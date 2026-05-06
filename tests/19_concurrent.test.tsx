import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FilterList } from '../src/19_concurrent'

it('filters items as you type', async () => {
  const user = userEvent.setup()
  render(<FilterList items={['apple', 'apricot', 'banana']} />)
  expect(screen.getAllByRole('listitem')).toHaveLength(3)
  await user.type(screen.getByRole('textbox'), 'ap')
  // Once any pending transition has settled the list should be filtered.
  expect(await screen.findByText('apple')).toBeInTheDocument()
  expect(await screen.findByText('apricot')).toBeInTheDocument()
  expect(screen.queryByText('banana')).not.toBeInTheDocument()
})

it('exposes an isPending indicator', () => {
  render(<FilterList items={['x']} />)
  expect(screen.getByTestId('pending')).toHaveTextContent(/idle|pending/)
})
