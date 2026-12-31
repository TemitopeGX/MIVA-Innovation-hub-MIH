import type { Metadata } from "next";
import AuthForm from "@/components/auth-form";
import AuthShell from "@/components/auth-shell";

export const metadata: Metadata = { title: "Sign in" };

export default function SignIn() {
  return (
    <AuthShell title="Welcome back" text="Sign in to see events, projects and sessions.">
      <AuthForm mode="signin" />
    </AuthShell>
  );
}
