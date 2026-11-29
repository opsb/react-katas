// Kata 03 — Conditional rendering

type Props = { isLoggedIn: boolean; isAdmin: boolean }

export function Banner({isLoggedIn, isAdmin}: Props) {
  return isLoggedIn ? <LoggedIn isAdmin={isAdmin} /> : <LoggedOut />
}

function LoggedOut() {
  return (<p>Please sign in</p>)
}

function LoggedIn({isAdmin} : {isAdmin : boolean}) {
  return (
    <>
    <p>Welcome back!</p>
    {isAdmin && <p>Admin tools</p>}
    </>
  )
}


