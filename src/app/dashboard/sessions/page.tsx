import type { Metadata } from "next";
import { Title } from "@/components/dashboard-ui";
import SessionGrid from "@/components/session-grid";

export const metadata: Metadata = { title: "Sessions" };

export default function Page() {
  return (
    <>
      <Title title="Recorded sessions" text="Catch up whenever it suits you." />
      <SessionGrid />
    </>
  );
}
