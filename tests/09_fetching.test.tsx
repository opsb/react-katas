import { render, screen } from '@testing-library/react'
import { UserList } from '../src/09_fetching'

it('shows loading then a list of users', async () => {
  const fetcher = () => Promise.resolve(['Ada', 'Linus'])
  render(<UserList fetcher={fetcher} />)
  expect(screen.getByText('Loading...')).toBeInTheDocument()
  expect(await screen.findByText('Ada')).toBeInTheDocument()
  expect(screen.getByText('Linus')).toBeInTheDocument()
})

it('shows error on rejection', async () => {
  const fetcher = () => Promise.reject(new Error('nope'))
  render(<UserList fetcher={fetcher} />)
  expect(await screen.findByText('Error')).toBeInTheDocument()
})
