// Kata 24 — useOptimistic (React 19)

type Props = { initial: string[]; send: (msg: string) => Promise<void> }

export function Chat(_props: Props) {
  // TODO: useState messages = initial.
  // useOptimistic(messages, (state, optimistic: string) => [...state, `${optimistic} (sending…)`]).
  //
  // <form action={async (formData) => {
  //   const text = formData.get('text') as string
  //   addOptimistic(text)
  //   await send(text)
  //   setMessages(m => [...m, text])
  // }}>
  //   <input name="text" /><button>Send</button>
  // </form>
  // <ul>{optimisticMessages.map((m, i) => <li key={i}>{m}</li>)}</ul>
  return null
}
