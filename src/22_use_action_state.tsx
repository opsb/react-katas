// Kata 22 — useActionState (React 19)
//
// useActionState wraps a form action and returns [state, action, isPending].

export type State = { message: string; error: string | null }

export function GreetForm() {
  // TODO: import { useActionState } from 'react'.
  // const [state, action, isPending] = useActionState(reducer, initial).
  //
  // Reducer signature: async (prevState, formData) => nextState.
  // - If formData.get('name') is empty, return { message: '', error: 'name required' }.
  // - Otherwise return { message: `hello ${name}`, error: null }.
  //
  // Render <form action={action}> with <input name="name">,
  //        a submit <button>, and:
  //   - <p data-testid="message">{state.message}</p>
  //   - <p data-testid="error">{state.error ?? ''}</p>
  //   - <p data-testid="pending">{isPending ? 'pending' : 'idle'}</p>
  return null
}
