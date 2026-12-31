import type { Metadata } from "next";
import { Title } from "@/components/dashboard-ui";
import MyEvents from "@/components/my-events";

export const metadata: Metadata = { title: "My events" };

export default function Page() {
  return (
    <>
      <Title title="My events" text="RSVP and keep track of what you are attending." />
      <MyEvents />
    </>
  );
}
