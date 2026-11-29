// Kata 17 — Portals (createPortal)

import type { ReactNode } from 'react'

type Props = { container: HTMLElement; children: ReactNode }

export function Modal(_props: Props) {
  // A modal that escapes its place in the React tree and renders
  // its `children` (wrapped in `role="dialog"`) into the supplied
  // DOM `container` instead — useful for popovers and dialogs that
  // need to sit above everything else, regardless of where the
  // component lives in the tree.
  return null
}
