import type { Metadata } from "next";
import Overview from "@/components/dashboard-overview";
import { images } from "@/lib/images";

export const metadata: Metadata = { title: "Dashboard" };

export default function Dashboard() {
  return (
    <>
      <div className="relative mb-6 overflow-hidden rounded-2xl bg-navy">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images.banner(1800)} alt="" className="absolute inset-0 size-full object-cover object-[center_60%]" />
        <div className="relative flex min-h-56 flex-col justify-end bg-gradient-to-r from-navy-deep/95 via-navy-deep/65 to-navy-deep/10 p-6 text-white md:min-h-64 md:p-10">
          <h1 className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Welcome back</h1>
          <p className="mt-2 max-w-md text-white/85">Here is what is happening at the Hub.</p>
        </div>
      </div>
      <Overview />
    </>
  );
}
