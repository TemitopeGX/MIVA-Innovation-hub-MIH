export const panel = "rounded-2xl bg-white p-6";

export function Title({ title, text }: { title: string; text: string }) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">{title}</h1>
      <p className="mt-2 text-slate">{text}</p>
    </div>
  );
}
