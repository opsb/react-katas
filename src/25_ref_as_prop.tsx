// Kata 25 — Ref as a prop (React 19)
//
// React 19 lets you accept `ref` as a regular prop. No `forwardRef` needed.
// (Compare with appendix_04_forward_ref to see what this replaced.)

import type { Ref } from 'react'

type Props = { ref?: Ref<HTMLInputElement>; placeholder?: string }

export function FancyInput(_props: Props) {
  // A text field that exposes its underlying DOM node to the parent.
  // Pull `ref` straight off props and hand it to the input — in
  // React 19 there's nothing else to do.
  return null
}
