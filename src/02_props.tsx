// Kata 02 — Props
// Destructure props, default a value, render `children`.

import type { ReactNode } from 'react'

type Props = { name?: string; children?: ReactNode }

export function Hello(_props: Props) {
  // TODO: render <p>Hello, {name}!</p> with name defaulting to "friend"
  // TODO: render children inside a <footer>
  return null
}
