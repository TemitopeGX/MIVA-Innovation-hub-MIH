"use client";

import { useLive } from "@/lib/content";
import { formatDate } from "@/lib/data";

export default function SessionGrid() {
  const { sessions } = useLive();
  if (!sessions.length) return <p className="text-slate">No sessions yet.</p>;
  return (
    <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
      {sessions.map((s) => {
        // Only web addresses become links.
        const link = /^https?:\/\//i.test(s.videoUrl) ? s.videoUrl : "";
        return (
          <article key={s.id}>
            <div className="relative aspect-video overflow-hidden rounded-3xl bg-navy">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image} alt="" loading="lazy" className="size-full object-cover opacity-80" />
              {link ? (
                <a href={link} target="_blank" rel="noreferrer" className="absolute bottom-4 left-4 rounded-full bg-red px-4 py-1.5 text-xs font-semibold text-white">▶ Watch recording</a>
              ) : (
                <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-1.5 text-xs font-semibold">Recording coming soon</span>
              )}
            </div>
            <h2 className="mt-4 text-xl font-bold tracking-tight">{s.title}</h2>
            <p className="mt-1 text-slate">{formatDate(s.date)} · {s.description}</p>
          </article>
        );
      })}
    </div>
  );
}
