"use client";

import { type ChangeEvent, useState } from "react";

export type Field = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "date" | "month" | "url" | "email" | "select" | "checkbox" | "image" | "lines" | "list";
  options?: (string | number | { value: string; label: string })[];
  fields?: Field[]; // for "list"
  noun?: string; // for "list"
  required?: boolean;
  hint?: string;
  wide?: boolean;
};

export type Values = Record<string, unknown>;

export const input = "mt-2 w-full rounded-xl border border-navy/15 bg-white px-4 font-normal focus:border-navy";
export const small = "rounded-full border border-navy/15 px-3 py-1.5 text-xs font-semibold hover:border-navy disabled:opacity-30";

// Shrinks a chosen file so it fits in browser storage.
async function shrink(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1400 / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d")!;
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.75);
}

function ImageInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const [error, setError] = useState("");

  async function upload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      onChange(await shrink(file));
      setError("");
    } catch {
      setError("That file could not be read as an image.");
    }
  }

  return (
    <div className="text-sm font-semibold">
      {label}
      <div className="mt-2 flex flex-wrap items-center gap-3">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-20 w-32 rounded-xl object-cover" />
        ) : (
          <span className="grid h-20 w-32 place-items-center rounded-xl bg-mist text-xs font-normal text-slate">No image</span>
        )}
        <label className={`${small} cursor-pointer focus-within:border-navy`}>
          Upload
          <input type="file" accept="image/*" onChange={upload} className="sr-only" />
        </label>
        {value && <button type="button" className={small} onClick={() => onChange("")}>Remove</button>}
      </div>
      <input type="text" aria-label={`${label} web address`} placeholder="or paste an image address" value={value.startsWith("data:") ? "" : value} onChange={(e) => onChange(e.target.value)} className={`${input} h-11`} />
      {error && <p role="alert" className="mt-1 font-normal text-red-dark">{error}</p>}
    </div>
  );
}

function ListInput({ field, value, onChange }: { field: Field; value: Values[]; onChange: (value: Values[]) => void }) {
  const noun = field.noun ?? "item";
  const move = (from: number, to: number) => {
    const next = [...value];
    next.splice(to, 0, ...next.splice(from, 1));
    onChange(next);
  };

  return (
    <fieldset>
      <legend className="text-sm font-semibold">{field.label}</legend>
      <div className="mt-2 space-y-3">
        {value.map((item, i) => (
          <div key={i} className="rounded-2xl border border-line bg-mist/50 p-4">
            <div className="mb-3 flex items-center gap-2">
              <span className="mr-auto text-xs font-semibold text-slate">{noun} {i + 1}</span>
              <button type="button" className={small} disabled={i === 0} onClick={() => move(i, i - 1)} aria-label={`Move ${noun} ${i + 1} up`}>↑</button>
              <button type="button" className={small} disabled={i === value.length - 1} onClick={() => move(i, i + 1)} aria-label={`Move ${noun} ${i + 1} down`}>↓</button>
              <button type="button" className={small} onClick={() => onChange(value.filter((_, x) => x !== i))}>Remove</button>
            </div>
            <Fields fields={field.fields!} value={item} onChange={(next) => onChange(value.map((old, x) => (x === i ? next : old)))} />
          </div>
        ))}
      </div>
      <button type="button" className={`${small} mt-3`} onClick={() => onChange([...value, Object.fromEntries(field.fields!.map((f) => [f.key, f.type === "checkbox" ? false : ""]))])}>+ Add {noun}</button>
    </fieldset>
  );
}

export function Fields({ fields, value, onChange }: { fields: Field[]; value: Values; onChange: (value: Values) => void }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map((field) => {
        const { key, label, type = "text" } = field;
        const set = (next: unknown) => onChange({ ...value, [key]: next });
        const wide = field.wide || ["textarea", "image", "lines", "list"].includes(type) ? "sm:col-span-2" : "";
        const text = String(value[key] ?? "");

        return (
          <div key={key} className={wide}>
            {type === "image" ? (
              <ImageInput label={label} value={text} onChange={set} />
            ) : type === "list" ? (
              <ListInput field={field} value={(value[key] as Values[]) ?? []} onChange={set} />
            ) : type === "checkbox" ? (
              <label className="flex items-center gap-3 py-2 text-sm font-semibold">
                <input type="checkbox" checked={Boolean(value[key])} onChange={(e) => set(e.target.checked)} className="size-5 accent-navy" />
                {label}
              </label>
            ) : (
              <label className="block text-sm font-semibold">
                {label}
                {type === "textarea" ? (
                  <textarea rows={3} required={field.required} value={text} onChange={(e) => set(e.target.value)} className={`${input} py-3`} />
                ) : type === "lines" ? (
                  <textarea rows={4} value={((value[key] as string[]) ?? []).join("\n")} onChange={(e) => set(e.target.value.split("\n"))} className={`${input} py-3`} />
                ) : type === "select" ? (
                  <select value={text} onChange={(e) => set(typeof field.options![0] === "number" ? Number(e.target.value) : e.target.value)} className={`${input} h-11`}>
                    {field.options!.map((o) => (typeof o === "object" ? <option key={o.value} value={o.value}>{o.label}</option> : <option key={o} value={o}>{o}</option>))}
                  </select>
                ) : (
                  <input type={type} required={field.required} value={text} onChange={(e) => set(e.target.value)} className={`${input} h-11`} />
                )}
                {(field.hint || type === "lines") && <span className="mt-1.5 block text-xs font-normal text-slate">{field.hint ?? "One per line."}</span>}
              </label>
            )}
          </div>
        );
      })}
    </div>
  );
}

// Trims the blank lines left over from "one per line" boxes.
export function tidy<T>(value: T): T {
  if (Array.isArray(value)) return value.map(tidy).filter((v) => v !== "") as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, tidy(v)])) as T;
  return (typeof value === "string" ? value.trim() : value) as T;
}

export const FULL = "Could not save: this browser's storage is full. Use image addresses instead of uploads, or remove some images.";
