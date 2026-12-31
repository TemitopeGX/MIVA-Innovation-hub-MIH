"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { btn, Field } from "./ui";

export default function AuthForm({ mode }: { mode: "signin" | "register" }) {
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  const register = mode === "register";

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (register && data.get("password") !== data.get("confirm")) return setMessage("The passwords do not match.");
    setMessage("Accounts are not connected yet. Nothing was sent or saved.");
  }

  const type = show ? "text" : "password";
  return (
    <form onSubmit={submit} className="space-y-5">
      {register && <Field label="Full name" name="name" autoComplete="name" required />}
      <Field label={register ? "Student email" : "Email"} name="email" type="email" autoComplete="email" required />
      <Field label="Password" name="password" type={type} minLength={register ? 8 : undefined} hint={register ? "At least 8 characters." : undefined} autoComplete={register ? "new-password" : "current-password"} required />
      {register && <Field label="Confirm password" name="confirm" type={type} minLength={8} autoComplete="new-password" required />}
      <div className="flex justify-between text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" checked={show} onChange={() => setShow(!show)} /> Show password</label>
        {!register && <Link href="/reset-password" className="font-semibold hover:text-red">Forgot password?</Link>}
      </div>
      {register && (
        <label className="flex gap-2 text-sm">
          <input type="checkbox" required />
          <span>I agree to the <Link href="/terms" className="underline">Terms and Conditions</Link> and the <Link href="/privacy" className="underline">Privacy Policy</Link>.</span>
        </label>
      )}
      <button className={`${btn.red} w-full`}>{register ? "Create account" : "Sign in"}</button>
      <p role="status" className="text-sm font-semibold text-red-dark">{message}</p>
      <Link href="/dashboard" className="block text-center text-sm font-bold underline">Preview the member dashboard</Link>
      {!register && <Link href="/team-signin" className="block text-center text-sm font-bold underline">Team Lead sign in</Link>}
      <p className="text-center text-sm text-slate">
        {register ? "Already a member? " : "New here? "}
        <Link href={register ? "/signin" : "/register"} className="font-bold text-navy underline">{register ? "Sign in" : "Sign up"}</Link>
      </p>
    </form>
  );
}
