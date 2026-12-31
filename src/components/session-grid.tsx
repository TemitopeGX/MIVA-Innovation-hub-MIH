import { sessions } from "@/lib/data";

export default function SessionGrid() {
  return (
    <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
      {sessions.map((s) => (
        <article key={s.title}>
          <div className="relative aspect-video overflow-hidden rounded-3xl bg-navy">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.image(700)} alt="" loading="lazy" className="size-full object-cover opacity-80" />
            <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-1.5 text-xs font-semibold">Recording coming soon</span>
          </div>
          <h2 className="mt-4 text-xl font-bold tracking-tight">{s.title}</h2>
          <p className="mt-1 text-slate">{s.date} · {s.description}</p>
        </article>
      ))}
    </div>
  );
}
