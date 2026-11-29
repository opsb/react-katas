// Kata 23 — useFormStatus (React 19)
//
// useFormStatus reads the parent <form>'s pending state — no prop drilling.

type Props = { onSubmit: (formData: FormData) => Promise<void> }

export function SubmitButton() {
  // The form's submit button. It reads the surrounding form's
  // pending state without being passed it as a prop. While the
  // form's action is in flight the button is disabled and reads
  // "Saving…"; the rest of the time it's enabled and reads "Save".
  return null
}

export function SaveForm(_props: Props) {
  // A single-field form (the field is named "x") wrapped around
  // `onSubmit`. The submit button lives in <SubmitButton />, which
  // figures out the form is busy without being passed a flag.
  return null
}
