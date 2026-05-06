import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Tabs, Tab, Panel } from '../src/18_compound_components'

it('shows the panel matching the active tab', async () => {
  const user = userEvent.setup()
  render(
    <Tabs defaultValue="a">
      <Tab value="a">Tab A</Tab>
      <Tab value="b">Tab B</Tab>
      <Panel value="a">A content</Panel>
      <Panel value="b">B content</Panel>
    </Tabs>
  )

  expect(screen.getByText('A content')).toBeInTheDocument()
  expect(screen.queryByText('B content')).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Tab A' })).toHaveAttribute('data-active', 'true')

  await user.click(screen.getByRole('button', { name: 'Tab B' }))

  expect(screen.queryByText('A content')).not.toBeInTheDocument()
  expect(screen.getByText('B content')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Tab B' })).toHaveAttribute('data-active', 'true')
})
