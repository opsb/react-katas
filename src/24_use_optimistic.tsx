// Kata 24 — useOptimistic (React 19)

type Props = { initial: string[]; send: (msg: string) => Promise<void> }

export function Chat(_props: Props) {
  // A tiny chat list. The user types a message into the "text"
  // field, presses "Send", and the message immediately shows up
  // in the list with " (sending…)" after it — even though the
  // network call hasn't finished yet. Once `send` resolves, that
  // optimistic entry is replaced by the final, confirmed message.
  // The form is a single text field (named "text") and a button
  // labelled "Send".
  return null
}
