import type { Metadata } from "next";
import { container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Terms and Conditions" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms and Conditions" />
      <p className={`${container} py-14 pb-32 text-lg text-slate`}>This policy has not been written yet.</p>
    </>
  );
}
