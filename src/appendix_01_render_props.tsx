// Appendix 01 — Render props (legacy)
//
// Replaced by custom hooks (kata 13). Kept here so you can recognise it
// when working in older codebases.
//
// Usage:
//   <Toggle>
//     {({ on, toggle }) => <button onClick={toggle}>{on ? 'on' : 'off'}</button>}
//   </Toggle>

import type { ReactNode } from 'react'

type Props = { children: (api: { on: boolean; toggle: () => void }) => ReactNode }

export function Toggle(_props: Props) {
  // TODO: useState for `on`, define toggle, call children({ on, toggle }).
  return null
}
