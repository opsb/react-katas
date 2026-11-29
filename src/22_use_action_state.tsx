// Kata 22 — useActionState (React 19)
//
// useActionState wraps a form action and returns [state, action, isPending].

export type State = { message: string; error: string | null }

export function GreetForm() {
  // A "say hello" form. The user types a name into the field
  // (named "name"), submits, and one of two things happens:
  //   - if the field was blank, the error line says "name required"
  //     and the message line stays empty.
  //   - otherwise the message line says "hello <name>" and the
  //     error line clears.
  // Three status lines mirror the current state, each tagged via
  // data-testid: "message", "error", and "pending" (showing
  // "pending" while the action is in flight, "idle" otherwise).
  return null
}
