// Kata 15 — Error boundaries (still class-only in React 19)

import { Component } from 'react'
import type { ReactNode } from 'react'

type Props = { children: ReactNode; fallback: ReactNode }
type State = { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  // A safety net for descendants. While they're rendering happily,
  // it shows them through. If any of them throws while rendering,
  // it catches the error and shows `fallback` instead.
  // (Has to be a class — error boundaries still have no hooks API.)
  state: State = { hasError: false }
  render() { return this.props.children }
}

export function Boom(): ReactNode {
  throw new Error('boom')
}
