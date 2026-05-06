// Kata 18 — Compound components via context
//
// API goal:
//   <Tabs defaultValue="a">
//     <Tab value="a">Tab A</Tab>
//     <Tab value="b">Tab B</Tab>
//     <Panel value="a">A content</Panel>
//     <Panel value="b">B content</Panel>
//   </Tabs>
//
// Clicking a Tab activates it. The matching Panel becomes visible.

import type { ReactNode } from 'react'

type TabsProps = { defaultValue: string; children: ReactNode }
export function Tabs(_props: TabsProps) {
  // TODO: hold active value in state, expose via a context to Tab/Panel.
  return null
}

type TabProps = { value: string; children: ReactNode }
export function Tab(_props: TabProps) {
  // TODO: render <button data-active="true|false" onClick={() => setActive(value)}>
  return null
}

type PanelProps = { value: string; children: ReactNode }
export function Panel(_props: PanelProps) {
  // TODO: render children only when this panel's value matches the active value.
  return null
}
