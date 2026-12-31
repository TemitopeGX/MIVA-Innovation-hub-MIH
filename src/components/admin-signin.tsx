"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./logo";
import { btn, Field } from "./ui";

export default function AdminSignIn() {
  const [sent, setSent] = useState(false);

  return (
    <main className="grid min-h-screen place-items-center bg-navy-deep p-5">
      <div className="w-full max-w-md rounded-[28px] bg-white p-8 md:p-10">
        <Logo hubOnly />
        <h1 className="mt-8 text-3xl font-bold tracking-[-0.03em]">Admin sign in</h1>
        <p className="mt-2 text-slate">For Hub leads and content managers.</p>
        <form
          className="mt-8 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <Field label="Email" type="email" name="email" autoComplete="username" required />
          <Field label="Password" type="password" name="password" autoComplete="current-password" required />
          <button className={`${btn.red} w-full`}>Sign in</button>
        </form>
        <p role="status" className="mt-4 rounded-xl bg-mist px-4 py-3 text-sm text-slate">
          {sent ? "Nothing was sent: sign-in needs a backend." : "Design preview: sign-in is not connected yet."}{" "}
          <Link href="/admin" className="font-semibold text-red-dark">Preview the admin panel →</Link>
        </p>
        <Link href="/team-signin" className="mt-6 block text-center text-sm font-bold underline">Team Lead? Sign in here</Link>
        <Link href="/" className="mt-3 block text-center text-sm font-semibold text-slate hover:text-navy">← Back to website</Link>
      </div>
    </main>
  );
}
