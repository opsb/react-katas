// Kata 21 — Form actions (React 19)
//
// `<form action={asyncFn}>` — React handles pending state and resets the form.

type Props = { onSubmit: (name: string) => Promise<void> }

export function NameForm(_props: Props) {
  // TODO: render <form action={action}> with an <input name="name"> and a submit button.
  // Define action as: async (formData) => { await onSubmit(formData.get('name') as string) }
  // Pass it directly to <form action={action}>.
  return null
}
