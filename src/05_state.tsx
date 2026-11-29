// Kata 05 — State (useState)

import { useCallback, useState } from "react";


const useCounter = (): [number, () => void] => {
  const [count, setCount] = useState(0);
  const incr = useCallback(
    () => setCount((currentCount) => currentCount + 1),
    [count],
  );

  return [count, incr];
}

export function Counter() {
  const [count, incr] = useCounter();

  return (
    <>
      <p>Count:{count}</p>
      <button onClick={incr}>+</button>
    </>
  );
}
