"use client";
import { useActionState } from "react";
import { login } from "./actions";
export function Login() {
  const [error, action, busy] = useActionState(login, "");
  return (
    <form action={action} className="max-w-sm space-y-4">
      <label className="block">Password<input name="password" type="password" required autoComplete="current-password" className="field" /></label>
      <button disabled={busy} className="btn">Log in</button>
      <p role="alert">{error}</p>
    </form>
  );
}
