import type { Metadata } from "next";
import { Title } from "@/components/dashboard-ui";
import Settings from "@/components/settings";

export const metadata: Metadata = { title: "Profile and settings" };

export default function Page() {
  return (
    <>
      <Title title="Profile and settings" text="Your details, preferences and account." />
      <Settings />
    </>
  );
}
