import type { ComponentProps, ReactNode } from "react";

const base = "inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold whitespace-nowrap transition";
export const btn = {
  red: `${base} bg-red text-white hover:bg-red-dark`,
  navy: `${base} bg-navy text-white hover:bg-steel`,
  white: `${base} bg-white text-navy hover:bg-mist`,
  outline: `${base} border border-navy/20 text-navy hover:border-navy`,
};

export const container = "mx-auto w-full max-w-[1840px] px-5 md:px-10 xl:px-14";
export const h2 = "text-4xl font-bold tracking-[-0.03em] leading-[1.1] md:text-5xl";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-sm font-semibold text-red-dark">
      <span aria-hidden className="h-0.5 w-8 bg-red" />
      {children}
    </p>
  );
}

export function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-14 grid items-end gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={`${h2} mt-5`}>{title}</h2>
      </div>
      {children && <div className="text-lg leading-relaxed text-slate lg:col-span-4 lg:col-start-9">{children}</div>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className={container}>
      <div className="grid items-end gap-6 border-b border-line pt-16 pb-12 md:pt-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-5xl leading-[1.05] font-bold tracking-[-0.035em] md:text-6xl">{title}</h1>
        </div>
        {text && <p className="text-lg leading-relaxed text-slate lg:col-span-4 lg:col-start-9">{text}</p>}
      </div>
    </div>
  );
}

export function Badge({ children, tone = "navy" }: { children: ReactNode; tone?: "navy" | "red" | "tan" }) {
  const dots = { navy: "bg-navy", red: "bg-red", tan: "bg-tan" };
  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold text-steel">
      <span aria-hidden className={`size-2 rounded-full ${dots[tone]}`} />
      {children}
    </span>
  );
}

export function Field({ label, hint, ...props }: ComponentProps<"input"> & { label: string; hint?: string }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input {...props} className="mt-2 h-12 w-full rounded-xl border border-navy/15 bg-white px-4 font-normal focus:border-navy" />
      {hint && <span className="mt-1.5 block text-xs font-normal text-slate">{hint}</span>}
    </label>
  );
}
