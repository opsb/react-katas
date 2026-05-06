// Kata 25 — Ref as a prop (React 19)
//
// React 19 lets you accept `ref` as a regular prop. No `forwardRef` needed.
// (Compare with appendix_04_forward_ref to see what this replaced.)

import type { Ref } from 'react'

type Props = { ref?: Ref<HTMLInputElement>; placeholder?: string }

export function FancyInput(_props: Props) {
  // TODO: destructure `ref` from props and forward it onto an <input ref={ref} />.
  return null
}
