// Kata 23 — useFormStatus (React 19)
//
// useFormStatus reads the parent <form>'s pending state — no prop drilling.

type Props = { onSubmit: (formData: FormData) => Promise<void> }

export function SubmitButton() {
  // TODO: import { useFormStatus } from 'react-dom'.
  // const { pending } = useFormStatus()
  // Render <button type="submit" disabled={pending}>{pending ? 'Saving…' : 'Save'}</button>.
  return null
}

export function SaveForm(_props: Props) {
  // TODO: render <form action={onSubmit}> containing an <input name="x"> and <SubmitButton />.
  return null
}
