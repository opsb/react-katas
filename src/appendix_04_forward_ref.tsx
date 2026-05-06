// Appendix 04 — forwardRef (legacy)
//
// React 19 lets components accept `ref` as a regular prop (kata 25).
// `forwardRef` is no longer needed for new code, but you'll still find it.

import { forwardRef } from 'react'

type Props = { placeholder?: string }

export const FancyInput = forwardRef<HTMLInputElement, Props>((_props, _ref) => {
  // TODO: return <input ref={ref} placeholder={placeholder} />.
  return null
})
FancyInput.displayName = 'FancyInput'
