import { useRef, useEffect } from 'react'
import { render, screen } from '@testing-library/react'
import { FancyInput } from '../src/appendix_04_forward_ref'

it('forwardRef gives the parent the inner DOM node', () => {
  let captured: HTMLInputElement | null = null
  function Host() {
    const ref = useRef<HTMLInputElement>(null)
    useEffect(() => { captured = ref.current }, [])
    return <FancyInput ref={ref} placeholder="hi" />
  }
  render(<Host />)
  expect(captured).toBe(screen.getByRole('textbox'))
  expect(screen.getByPlaceholderText('hi')).toBeInTheDocument()
})
