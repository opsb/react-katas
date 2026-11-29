// Kata 19 — Concurrent rendering (useTransition)

type Props = { items: string[] }

export function FilterList(_props: Props) {
  // A search box over the supplied `items`. As the user types, the
  // text in the input updates instantly; the filtered list below
  // updates as a low-priority transition, so heavy filtering work
  // doesn't make typing feel laggy.
  // A status line above the list reads "pending" while a
  // transition is in flight and "idle" once it has settled
  // (tagged `data-testid="pending"`).
  return null
}
