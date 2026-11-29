import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderHook, act } from '@testing-library/react'
import { useToggle, ToggleDemo } from '../src/13_custom_hooks'

it('useToggle flips a boolean', () => {
  const { result } = renderHook(() => useToggle(false))
  expect(result.current[0]).toBe(false)
  act(() => result.current[1]())
  expect(result.current[0]).toBe(true)
  act(() => result.current[1]())
  expect(result.current[0]).toBe(false)
})

it('ToggleDemo flips its label', async () => {
  const user = userEvent.setup()
  const { container } = render(<ToggleDemo />)

  expect(container).toMatchInlineSnapshot(`
    <div>
      <button>
        off
      </button>
    </div>
  `)

  await user.click(screen.getByRole('button'))

  expect(container).toMatchInlineSnapshot(`
    <div>
      <button>
        on
      </button>
    </div>
  `)
})
