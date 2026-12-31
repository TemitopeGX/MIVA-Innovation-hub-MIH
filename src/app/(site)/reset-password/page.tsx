import type { Metadata } from "next";
import AuthShell from "@/components/auth-shell";
import ResetFlow from "./flow";

export const metadata: Metadata = { title: "Reset password" };

export default function ResetPassword() {
  return (
    <AuthShell title="Reset your password" text="Verify it is you by email, or answer your security questions.">
      <ResetFlow />
    </AuthShell>
  );
}
