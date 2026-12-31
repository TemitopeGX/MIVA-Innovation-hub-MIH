import type { Metadata } from "next";
import { Title } from "@/components/dashboard-ui";
import MyTeam from "@/components/my-team";

export const metadata: Metadata = { title: "My team" };

export default function Page() {
  return (
    <>
      <Title title="My team" text="Join one team to learn and build with. You can leave and pick another later." />
      <MyTeam />
    </>
  );
}
