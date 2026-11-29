// Kata 21 — Form actions (React 19)
//
// `<form action={asyncFn}>` — React handles pending state and resets the form.

type Props = { onSubmit: (name: string) => Promise<void> }

export function NameForm(_props: Props) {
  // A form with a single field called "name" and a submit button.
  // When the user submits it, pull the typed-in name out of the
  // form data and hand it to the parent's `onSubmit` callback
  // (which returns a promise — React tracks pending state for free).
  return null
}
