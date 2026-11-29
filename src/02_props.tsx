// Kata 02 — Props
// Destructure props, default a value, render `children`.

import type { ReactNode } from 'react'

type Props = { name?: string; children?: ReactNode }

export function Hello({name = "friend", children}: Props) {
  return <footer><p>{`Hello, ${name}!`}</p>{children}</footer>
}
