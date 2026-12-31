import type { Metadata } from "next";
import { Title } from "@/components/dashboard-ui";
import MyProjects from "@/components/my-projects";

export const metadata: Metadata = { title: "My projects" };

export default function Page() {
  return (
    <>
      <Title title="My projects" text="Join a team and follow what it is building." />
      <MyProjects />
    </>
  );
}
