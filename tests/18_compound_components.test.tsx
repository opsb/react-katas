import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Tabs, Tab, Panel } from '../src/18_compound_components'

it('shows the panel matching the active tab', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <Tabs defaultValue="a">
      <Tab value="a">Tab A</Tab>
      <Tab value="b">Tab B</Tab>
      <Panel value="a">A content</Panel>
      <Panel value="b">B content</Panel>
    </Tabs>
  )

  expect(container).toMatchInlineSnapshot(`
    <div>
      <button
        data-active="true"
      >
        Tab A
      </button>
      <button
        data-active="false"
      >
        Tab B
      </button>
      A content
    </div>
  `)

  await user.click(screen.getByRole('button', { name: 'Tab B' }))

  expect(container).toMatchInlineSnapshot(`
    <div>
      <button
        data-active="false"
      >
        Tab A
      </button>
      <button
        data-active="true"
      >
        Tab B
      </button>
      B content
    </div>
  `)
})
