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
  // Holds an on/off boolean internally. Instead of rendering a fixed
  // UI, it calls its `children` function with `{ on, toggle }` and
  // renders whatever that function returns — letting the caller
  // decide how to display the state.
  return null
}
