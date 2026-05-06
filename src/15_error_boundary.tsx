// Kata 15 — Error boundaries (still class-only in React 19)

import { Component } from 'react'
import type { ReactNode } from 'react'

type Props = { children: ReactNode; fallback: ReactNode }
type State = { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  // TODO: implement a class error boundary.
  // - state: { hasError: false }
  // - static getDerivedStateFromError -> { hasError: true }
  // - render: when hasError, render `fallback`; otherwise `children`.
  state: State = { hasError: false }
  render() { return this.props.children }
}

export function Boom(): ReactNode {
  throw new Error('boom')
}
