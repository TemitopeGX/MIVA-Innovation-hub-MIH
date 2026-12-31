import type { Metadata } from "next";
import { TeamSignIn } from "@/components/team/auth";

export const metadata: Metadata = { title: "Team Lead sign in" };

export default function Page() {
  return <TeamSignIn />;
}
