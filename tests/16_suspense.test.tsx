import { render, screen } from '@testing-library/react'
import { LazyHost } from '../src/16_suspense'

it('shows the fallback then the lazy content', async () => {
  const { container } = render(<LazyHost />)

  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        Loading kata…
      </p>
    </div>
  `)

  await screen.findByText('Loaded!')

  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        Loaded!
      </p>
    </div>
  `)
})
