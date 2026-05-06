import { render, screen } from '@testing-library/react'
import { LazyHost } from '../src/16_suspense'

it('shows the fallback then the lazy content', async () => {
  render(<LazyHost />)
  expect(screen.getByText('Loading kata…')).toBeInTheDocument()
  expect(await screen.findByText('Loaded!')).toBeInTheDocument()
})
