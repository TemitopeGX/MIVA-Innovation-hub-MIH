"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { type Content, useContent } from "@/lib/content";
import { btn } from "../ui";
import { type Field, Fields, FULL, tidy, type Values } from "./fields";
import { collections } from "./schema";
import { card, Icon, iconButton, PageHead, Pill } from "./ui";

type Kind = keyof typeof collections;
type Item = Values & { id: number };

function Drawer({ title, fields, item, onSave, onClose }: { title: string; fields: Field[]; item: Item; onSave: (item: Item) => boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<Values>(item);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!onSave({ ...tidy(draft), id: item.id })) setError(FULL);
  }

  return (
    <dialog ref={ref} onClose={onClose} aria-label={title} className="m-0 ml-auto h-dvh max-h-none w-full max-w-2xl bg-white p-0 text-navy backdrop:bg-navy-deep/60">
      <form onSubmit={submit} className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line px-5 py-4 md:px-8">
          <h2 className="text-xl font-bold">{title}</h2>
          <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="grid size-10 place-items-center rounded-full border border-line">✕</button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 md:px-8">
          <Fields fields={fields} value={draft} onChange={setDraft} />
        </div>
        <div className="border-t border-line px-5 py-4 md:px-8">
          {error && <p role="alert" className="mb-3 text-sm text-red-dark">{error}</p>}
          <div className="flex gap-3">
            <button className={btn.red}>Save</button>
            <button type="button" className={btn.outline} onClick={() => ref.current?.close()}>Cancel</button>
          </div>
        </div>
      </form>
    </dialog>
  );
}

export default function Collection({ kind }: { kind: Kind }) {
  const { content, save } = useContent();
  const config = collections[kind];
  const items = content[kind] as unknown as Item[];
  const [editing, setEditing] = useState<Item | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState<"table" | "grid">(kind === "projects" || kind === "sessions" ? "grid" : "table");
  const [error, setError] = useState("");

  const name = (item: Item) => String(item[config.name] || "Untitled");
  const text = (item: Item) => [name(item), ...config.columns.map(([, value]) => value(item))].join(" ").toLowerCase();
  const shown = items.filter((item) => (filter === "All" || config.tag(item) === filter) && text(item).includes(query.toLowerCase()));
  const reorder = config.sortable && !query && filter === "All";

  function write(next: Item[]) {
    try {
      save(kind, next as unknown as Content[Kind]);
      setError("");
      return true;
    } catch {
      setError(FULL);
      return false;
    }
  }

  function upsert(item: Item) {
    const exists = items.some((i) => i.id === item.id);
    const ok = write(exists ? items.map((i) => (i.id === item.id ? item : i)) : [...items, item]);
    if (ok) setEditing(null);
    return ok;
  }

  function move(index: number, by: number) {
    const next = [...items];
    [next[index], next[index + by]] = [next[index + by], next[index]];
    write(next);
  }

  function actions(item: Item) {
    const index = items.indexOf(item);
    return (
      <div className="flex justify-end gap-1.5">
        {reorder && (
          <>
            <button type="button" className={iconButton} disabled={index === 0} onClick={() => move(index, -1)} aria-label={`Move ${name(item)} up`} title="Move up"><Icon name="up" className="size-4" /></button>
            <button type="button" className={iconButton} disabled={index === items.length - 1} onClick={() => move(index, 1)} aria-label={`Move ${name(item)} down`} title="Move down"><Icon name="down" className="size-4" /></button>
          </>
        )}
        <button type="button" className={iconButton} onClick={() => setEditing(item)} aria-label={`Edit ${name(item)}`} title="Edit"><Icon name="edit" className="size-4" /></button>
        <button type="button" className={iconButton} onClick={() => write([...items, { ...item, id: Date.now(), [config.name]: `${name(item)} (copy)` }])} aria-label={`Duplicate ${name(item)}`} title="Duplicate"><Icon name="copy" className="size-4" /></button>
        <button type="button" className={`${iconButton} hover:!border-red hover:!text-red`} onClick={() => confirm(`Delete "${name(item)}"?`) && write(items.filter((i) => i.id !== item.id))} aria-label={`Delete ${name(item)}`} title="Delete"><Icon name="trash" className="size-4" /></button>
      </div>
    );
  }

  function picture(item: Item, className: string) {
    if (typeof item.image === "string" && item.image) {
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={item.image} alt="" loading="lazy" className={`${className} object-cover`} />;
    }
    return <span className={`${className} grid place-items-center bg-navy text-sm font-bold text-white`}>{name(item).slice(0, 2).toUpperCase()}</span>;
  }

  const title = (item: Item) => (
    <button type="button" onClick={() => setEditing(item)} className="text-left font-semibold hover:text-red">
      {name(item)}
      {item.visibility === "Draft" && kind !== "announcements" && <span className="ml-2"><Pill>Draft</Pill></span>}
    </button>
  );

  return (
    <>
      <PageHead title={config.title} text={config.text}>
        <button type="button" className={btn.red} onClick={() => setEditing({ ...config.blank, id: Date.now() })}><Icon name="plus" className="size-4" /> New {config.noun}</button>
      </PageHead>

      <div className={`${card} mb-5 flex flex-wrap items-center gap-3 p-3`}>
        <div className="flex flex-wrap gap-1">
          {["All", ...config.tags].map((t) => (
            <button key={t} type="button" aria-pressed={filter === t} onClick={() => setFilter(t)} className="rounded-lg px-3.5 py-2 text-sm font-semibold text-steel hover:bg-mist aria-pressed:bg-navy aria-pressed:text-white">
              {t} <span className="opacity-60">{t === "All" ? items.length : items.filter((i) => config.tag(i) === t).length}</span>
            </button>
          ))}
        </div>
        <div className="relative ml-auto w-full sm:w-64">
          <Icon name="search" className="pointer-events-none absolute top-2.5 left-3 size-5 text-slate" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${config.title.toLowerCase()}`} aria-label={`Search ${config.title.toLowerCase()}`} className="h-10 w-full rounded-lg border border-line bg-white pr-3 pl-10 text-sm focus:border-navy" />
        </div>
        <div className="flex gap-1">
          {(["table", "grid"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} aria-label={`${v === "table" ? "Table" : "Card"} view`} className={`${iconButton} aria-pressed:!border-navy aria-pressed:bg-navy aria-pressed:!text-white`}><Icon name={v} className="size-4" /></button>
          ))}
        </div>
      </div>
      {error && <p role="alert" className="mb-4 text-sm text-red-dark">{error}</p>}

      {!shown.length ? (
        <p className={`${card} py-16 text-center text-slate`}>{items.length ? "Nothing matches." : `No ${config.title.toLowerCase()} yet.`}</p>
      ) : view === "grid" ? (
        <ul className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
          {shown.map((item) => (
            <li key={item.id} className={`${card} flex flex-col overflow-hidden`}>
              <div className="relative">
                {picture(item, "h-44 w-full")}
                <span className="absolute top-3 left-3 rounded-full bg-white"><Pill>{config.tag(item)}</Pill></span>
              </div>
              <div className="flex-1 p-4">
                {title(item)}
                <dl className="mt-3 space-y-1.5 text-sm">
                  {config.columns.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4">
                      <dt className="text-slate">{label}</dt>
                      <dd className="truncate font-semibold">{value(item)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="border-t border-line p-3">{actions(item)}</div>
            </li>
          ))}
        </ul>
      ) : (
        <div className={`${card} overflow-x-auto`}>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-mist/60 text-xs font-semibold text-slate">
              <tr>
                <th className="px-5 py-3">{config.noun[0].toUpperCase() + config.noun.slice(1)}</th>
                {config.columns.map(([label]) => <th key={label} className="hidden px-4 py-3 md:table-cell">{label}</th>)}
                <th className="hidden px-4 py-3 sm:table-cell">{kind === "events" ? "Type" : "Status"}</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {shown.map((item) => (
                <tr key={item.id} className="hover:bg-mist/50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      {picture(item, kind === "members" ? "size-10 shrink-0 rounded-full" : "hidden h-12 w-16 shrink-0 rounded-lg sm:grid")}
                      {title(item)}
                    </div>
                  </td>
                  {config.columns.map(([label, value]) => <td key={label} className="hidden max-w-64 truncate px-4 py-3 text-steel md:table-cell">{value(item)}</td>)}
                  <td className="hidden px-4 py-3 sm:table-cell"><Pill>{config.tag(item)}</Pill></td>
                  <td className="px-5 py-3">{actions(item)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <Drawer
          key={editing.id}
          title={items.some((i) => i.id === editing.id) ? `Edit ${config.noun}` : `New ${config.noun}`}
          fields={config.fields}
          item={editing}
          onSave={upsert}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
