"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, type ReactNode, useState } from "react";
import { useLeadTeam, useTeams } from "@/lib/teams";
import Logo from "../logo";
import { btn, Field } from "../ui";

function Box({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center bg-navy-deep p-5">
      <div className="w-full max-w-md rounded-[28px] bg-white p-8 md:p-10">
        <Logo hubOnly />
        <h1 className="mt-8 text-3xl font-bold tracking-[-0.03em]">{title}</h1>
        <p className="mt-2 text-slate">{text}</p>
        {children}
        <Link href="/" className="mt-6 block text-center text-sm font-semibold text-slate hover:text-navy">← Back to website</Link>
      </div>
    </main>
  );
}

export function TeamSignIn() {
  const [sent, setSent] = useState(false);
  return (
    <Box title="Team Lead sign in" text="Manage your own team.">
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
        <Link href="/team" className="font-semibold text-red-dark">Preview the team dashboard →</Link>
      </p>
    </Box>
  );
}

// What the invited person would open from their email.
export function TeamInvite() {
  const [team] = useLeadTeam();
  const { saveTeam } = useTeams();
  const router = useRouter();
  const [error, setError] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("password") !== data.get("confirm")) return setError("The passwords do not match.");
    // The password is not stored anywhere: this is a preview of the screen.
    if (team.leadStatus === "Invited") saveTeam({ ...team, leadStatus: "Active" });
    router.push("/team");
  }

  if (!team) return null;
  return (
    <Box title={`Lead ${team.name}`} text={team.leadEmail ? `You were invited as Team Lead: ${team.leadEmail}` : "No one has been invited to lead this team yet."}>
      <form className="mt-8 space-y-4" onSubmit={submit}>
        <Field label="Choose a password" type="password" name="password" minLength={8} autoComplete="new-password" required />
        <Field label="Confirm password" type="password" name="confirm" minLength={8} autoComplete="new-password" required />
        <button className={`${btn.red} w-full`}>Accept invite</button>
        <p role="alert" className="text-sm text-red-dark">{error}</p>
      </form>
      <p className="rounded-xl bg-mist px-4 py-3 text-sm text-slate">Design preview: no email is sent and the password is not saved.</p>
    </Box>
  );
}
