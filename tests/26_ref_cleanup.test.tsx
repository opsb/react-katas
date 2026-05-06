import { render } from '@testing-library/react'
import { vi } from 'vitest'
import { Tracked } from '../src/26_ref_cleanup'

it('calls onAttach on mount and onDetach when removed', () => {
  const onAttach = vi.fn()
  const onDetach = vi.fn()
  const view = render(
    <Tracked visible={true} onAttach={onAttach} onDetach={onDetach} />
  )
  expect(onAttach).toHaveBeenCalledTimes(1)
  expect(onAttach.mock.calls[0][0]).toBeInstanceOf(HTMLDivElement)
  expect(onDetach).not.toHaveBeenCalled()

  view.rerender(
    <Tracked visible={false} onAttach={onAttach} onDetach={onDetach} />
  )
  expect(onDetach).toHaveBeenCalledTimes(1)
})
