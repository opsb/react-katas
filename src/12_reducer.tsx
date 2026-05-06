// Kata 12 — useReducer (todo list)

export type Todo = { id: number; text: string; done: boolean }

export type Action =
  | { type: 'add'; text: string }
  | { type: 'toggle'; id: number }
  | { type: 'remove'; id: number }

export function todoReducer(_state: Todo[], _action: Action): Todo[] {
  // TODO: handle 'add' (append a Todo with a unique id, done=false),
  //                 'toggle' (flip done on matching id),
  //                 'remove' (drop matching id).
  return []
}

export function TodoApp() {
  // TODO: useReducer(todoReducer, []) plus a controlled input + "add" button.
  // Render each todo as <li> containing:
  //   - the todo text
  //   - <button data-done={String(todo.done)}>toggle</button>
  //   - <button>remove</button>
  return null
}
