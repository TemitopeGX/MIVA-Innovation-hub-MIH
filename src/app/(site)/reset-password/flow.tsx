"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { btn, Field } from "@/components/ui";

type Step = "email" | "code" | "password" | "questions" | "done";

// Screen flow only: no email is sent and nothing is verified until a backend exists.
export default function ResetFlow() {
  const [step, setStep] = useState<Step>("email");
  const to = (next: Step) => (e: FormEvent) => {
    e.preventDefault();
    setStep(next);
  };
  const link = "block w-full text-center text-sm font-bold underline";

  return (
    <>
      <p className="mb-6 rounded-md bg-mist p-3 text-xs text-slate">Preview: no codes are sent yet.</p>
      {step === "email" && (
        <form onSubmit={to("code")} className="space-y-5">
          <Field key="email" label="Student email" type="email" required hint="We will send a 6-digit code." />
          <button className={`${btn.red} w-full`}>Send code</button>
          <button type="button" className={link} onClick={() => setStep("questions")}>Use security questions instead</button>
        </form>
      )}
      {step === "code" && (
        <form onSubmit={to("password")} className="space-y-5">
          <Field key="code" label="6-digit code" inputMode="numeric" pattern="\d{6}" maxLength={6} required />
          <button className={`${btn.red} w-full`}>Verify code</button>
          <button type="button" className={link} onClick={() => setStep("email")}>Use a different email</button>
        </form>
      )}
      {step === "questions" && (
        <form onSubmit={to("password")} className="space-y-5">
          <Field key="q1" label="Security question 1" required />
          <Field key="q2" label="Security question 2" required />
          <button className={`${btn.red} w-full`}>Continue</button>
          <button type="button" className={link} onClick={() => setStep("email")}>Back to email code</button>
        </form>
      )}
      {step === "password" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const confirm = e.currentTarget.elements.namedItem("confirm") as HTMLInputElement;
            if (data.get("password") !== data.get("confirm")) {
              confirm.setCustomValidity("The passwords do not match.");
              confirm.reportValidity();
              return;
            }
            setStep("done");
          }}
          onInput={(e) => (e.currentTarget.elements.namedItem("confirm") as HTMLInputElement).setCustomValidity("")}
          className="space-y-5"
        >
          <Field key="new" name="password" label="New password" type="password" minLength={8} required hint="At least 8 characters." />
          <Field key="confirm" name="confirm" label="Confirm new password" type="password" minLength={8} required />
          <button className={`${btn.red} w-full`}>Update password</button>
        </form>
      )}
      {step === "done" && (
        <div className="space-y-5">
          <p className="font-semibold">End of the preview. No password was changed.</p>
          <Link href="/signin" className={btn.navy}>Back to sign in</Link>
        </div>
      )}
    </>
  );
}
