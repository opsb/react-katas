// Appendix 04 — forwardRef (legacy)
//
// React 19 lets components accept `ref` as a regular prop (kata 25).
// `forwardRef` is no longer needed for new code, but you'll still find it.

import { forwardRef } from 'react'

type Props = { placeholder?: string }

export const FancyInput = forwardRef<HTMLInputElement, Props>((_props, _ref) => {
  // A text field that exposes its underlying DOM node to the parent
  // — but written the legacy way, with `forwardRef`. Compare with
  // kata 25, where the same component just accepts `ref` as a
  // regular prop.
  return null
})
FancyInput.displayName = 'FancyInput'
