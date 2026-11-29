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
  // The wrapping container. Tracks which tab is currently active
  // (starting at `defaultValue`) and shares it with the Tab and
  // Panel descendants below it.
  return null
}

type TabProps = { value: string; children: ReactNode }
export function Tab(_props: TabProps) {
  // A clickable tab button. Renders its `children` as the label.
  // Carries `data-active="true|false"` to mark whether this tab is
  // the currently active one. Clicking it makes it the active tab.
  return null
}

type PanelProps = { value: string; children: ReactNode }
export function Panel(_props: PanelProps) {
  // Content for a tab. Shows its `children` only while this panel's
  // `value` matches the active tab; otherwise renders nothing.
  return null
}
