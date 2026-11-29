import { render } from '@testing-library/react'
import { ThemedApp, ThemedButton } from '../src/11_context'

it('uses the default theme when no provider', () => {
  const { container } = render(<ThemedButton />)
  expect(container).toMatchInlineSnapshot(`
    <div>
      <button
        data-theme="light"
      >
        Click
      </button>
    </div>
  `)
})

it('reads the provided theme via the React 19 shorthand', () => {
  const { container } = render(
    <ThemedApp theme="dark">
      <ThemedButton />
    </ThemedApp>
  )
  expect(container).toMatchInlineSnapshot(`
    <div>
      <button
        data-theme="dark"
      >
        Click
      </button>
    </div>
  `)
})
