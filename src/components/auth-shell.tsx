import type { ReactNode } from "react";
import { images } from "@/lib/images";
import { container } from "./ui";

export default function AuthShell({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className={`${container} grid gap-10 py-8 lg:grid-cols-2`}>
      <aside className="relative hidden min-h-[640px] overflow-hidden rounded-[32px] bg-navy lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images.builder(1100)} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-transparent p-12 pt-40 text-white">
          <p className="text-4xl leading-tight font-bold tracking-[-0.03em]">Build what&apos;s next, together.</p>
          <p className="mt-3 text-white/75">Miva Innovation Hub</p>
        </div>
      </aside>
      <section className="mx-auto w-full max-w-md self-center py-12">
        <h1 className="text-4xl font-bold tracking-[-0.035em] md:text-5xl">{title}</h1>
        <p className="mt-4 text-lg text-slate">{text}</p>
        <div className="mt-10">{children}</div>
      </section>
    </div>
  );
}
