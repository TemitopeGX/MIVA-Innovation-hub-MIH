import type { Metadata } from "next";
import AuthForm from "@/components/auth-form";
import AuthShell from "@/components/auth-shell";

export const metadata: Metadata = { title: "Join the Hub" };

export default function Register() {
  return (
    <AuthShell title="Create your account" text="Join the Hub with your student email.">
      <AuthForm mode="register" />
    </AuthShell>
  );
}
