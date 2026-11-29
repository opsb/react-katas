// Kata 09 — Fetching with loading / error states
//
// In modern React, prefer Suspense + use(promise) (see kata 20).
// This kata is the imperative pattern you'll still see in older code.

import { useEffect, useState } from "react";

type Props = { fetcher: () => Promise<string[]> };

type UserState = "loading" | "error" | string[];

export function UserList({ fetcher }: Props) {
  // Fetches a list of users via the supplied `fetcher` function.
  // While the request is in flight the line "Loading..." shows.
  // If it rejects, the line "Error" shows instead.
  // Once it resolves, the loading line is replaced by a list with
  // one entry per user.

  const [userState, setUserState] = useState<UserState>("loading");

  useEffect(() => {
    let cancelled = false;
    fetcher()
      .then((users) => {
        if (!cancelled) setUserState(users);
      })
      .catch(() => {
        if (!cancelled) setUserState("error");
      });
    return () => {cancelled = true};
  }, [fetcher]);

  switch (userState) {
    case "loading":
      return <p>Loading...</p>;
    case "error":
      return <p>Error</p>;
    default:
      return (
        <ul>
          {userState.map((user) => (
            <li key={user}>{user}</li>
          ))}
        </ul>
      );
  }
}
