// Kata 12 — useReducer (todo list)

import { useActionState, useReducer, useState } from "react";

export type Todo = { id: number; text: string; done: boolean };

export type Action =
  | { type: "add"; text: string }
  | { type: "toggle"; id: number }
  | { type: "remove"; id: number };

const getNextId = (todos: Todo[]): number => {
  return todos.reduce((acc, item) => Math.max(item.id, acc), 0);
};

const addTodo = (todos: Todo[], todoText: string): Todo[] => {
  return [...todos, { id: getNextId(todos), text: todoText, done: false }];
};

const toggleTodo = (todos: Todo[], todoId: number): Todo[] => {
  return todos.map((todo) =>
    todo.id === todoId ? { ...todo, done: !todo.done } : todo,
  );
};

const removeTodo = (todos: Todo[], todoId: number): Todo[] => {
  return todos.filter((todo) => {
    return todo.id !== todoId;
  });
};

export function todoReducer(todos: Todo[], action: Action): Todo[] {
  // The state machine for a tiny todo list.
  //   - 'add'    → append a new todo with a fresh id, not done.
  //   - 'toggle' → flip the `done` flag on the todo with the given id.
  //   - 'remove' → drop the todo with the given id from the list.
  switch (action.type) {
    case "add":
      return addTodo(todos, action.text);
    case "toggle":
      return toggleTodo(todos, action.id);
    case "remove":
      return removeTodo(todos, action.id);
    default:
      return todos;
  }
}

export function TodoApp() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  // A todo list driven by todoReducer.
  // The user types a todo into a text field and presses the "add"
  // button to append it. Each todo shows up in the list with two
  // buttons next to it:
  //   - "toggle"  — flips the done flag (carries `data-done="true|false"`)
  //   - "remove"  — drops the todo from the list

  const [todoText, setTodoText] = useState("");

  const addTodo = () => {
    dispatch({ type: "add", text: todoText });
    setTodoText("");
  };

  return (
    <>
      <>
        <input
          type="text"
          value={todoText}
          onChange={(evt) => setTodoText(evt.target.value)}
        ></input>
        <button onClick={addTodo}>add</button>
        <ul>
          {todos.map((todo) => (
            <>
              <TodoListItem todo={todo} dispatch={dispatch} />
            </>
          ))}
        </ul>
      </>
    </>
  );
}

function TodoListItem({todo, dispatch} : {todo: Todo, dispatch: (action: Action) => void}): JSX.Element {
  return (
    <li key={todo.id}>
      {todo.text}
      <button
        data-done={todo.done}
        onClick={() => dispatch({ type: "toggle", id: todo.id })}
      >
        toggle
      </button>
      <button onClick={() => dispatch({ type: "remove", id: todo.id })}>
        remove
      </button>
    </li>
  );
}
