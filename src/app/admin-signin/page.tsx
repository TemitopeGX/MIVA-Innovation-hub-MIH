import type { Metadata } from "next";
import AdminSignIn from "@/components/admin-signin";

export const metadata: Metadata = { title: "Admin sign in" };

export default function Page() {
  return <AdminSignIn />;
}
