import { render, screen } from '@testing-library/react'
import { Banner } from '../src/03_conditional'

it('greets logged-in users', () => {
  render(<Banner isLoggedIn={true} isAdmin={false} />)
  expect(screen.getByText('Welcome back!')).toBeInTheDocument()
  expect(screen.queryByText('Please sign in')).not.toBeInTheDocument()
  expect(screen.queryByText('Admin tools')).not.toBeInTheDocument()
})

it('prompts logged-out users', () => {
  render(<Banner isLoggedIn={false} isAdmin={false} />)
  expect(screen.getByText('Please sign in')).toBeInTheDocument()
})

it('shows admin tools only for admins', () => {
  render(<Banner isLoggedIn={true} isAdmin={true} />)
  expect(screen.getByText('Admin tools')).toBeInTheDocument()
})
