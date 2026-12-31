"use client";

import { type FormEvent, useState } from "react";
import { btn, Field } from "@/components/ui";
import { DEFAULT_MONTHS } from "@/components/calendar-view";
import { events, formatDate, projects, sessions } from "@/lib/data";
import { useSaved } from "@/lib/use-saved";

const tabs = ["Events", "Projects", "Sessions", "Users", "Calendar"] as const;
type Item = { id: number; title: string; detail: string };
type User = { id: number; name: string; email: string; role: "Admin" | "Member"; active: boolean };

const seed = {
  Events: events.map((e) => ({ id: e.id, title: e.title, detail: formatDate(e.date) })),
  Projects: projects.map((p, i) => ({ id: i + 1, title: p.name, detail: p.status })),
  Sessions: sessions.map((s, i) => ({ id: i + 1, title: s.title, detail: s.date })),
};
const users: User[] = [1, 2, 3, 4].map((n) => ({ id: n, name: `Sample member ${n}`, email: `member${n}@example.com`, role: n === 1 ? "Admin" : "Member", active: n !== 4 }));

const th = "px-6 py-5 text-sm font-semibold text-slate";
const action = "font-bold hover:text-red";

function Manager({ kind, items, setItems }: { kind: string; items: Item[]; setItems: (items: Item[]) => void }) {
  const [editing, setEditing] = useState<Item | null>(null);
  const noun = kind.slice(0, -1).toLowerCase();

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const item = { id: editing!.id, title: String(data.get("title")), detail: String(data.get("detail")) };
    setItems(items.some((i) => i.id === item.id) ? items.map((i) => (i.id === item.id ? item : i)) : [...items, item]);
    setEditing(null);
  }

  return (
    <>
      <button type="button" className={btn.red} onClick={() => setEditing({ id: Math.max(0, ...items.map((i) => i.id)) + 1, title: "", detail: "" })}>New {noun}</button>
      {editing && (
        <form key={editing.id} onSubmit={save} className="mt-5 grid gapx-6 py-5 rounded-3xl border border-line bg-mist p-6 sm:grid-cols-2">
          <Field label="Title" name="title" defaultValue={editing.title} required />
          <Field label={kind === "Projects" ? "Status" : "Date"} name="detail" defaultValue={editing.detail} required />
          <div className="flex gap-3">
            <button className={btn.navy}>Save {noun}</button>
            <button type="button" className={btn.outline} onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </form>
      )}
      <div className="mt-5 overflow-x-auto rounded-3xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-mist"><tr><th className={th}>Title</th><th className={th}>{kind === "Projects" ? "Status" : "Date"}</th><th className={th}>Actions</th></tr></thead>
          <tbody className="divide-y divide-line">
            {items.map((i) => (
              <tr key={i.id}>
                <td className="px-6 py-5 font-semibold">{i.title}</td>
                <td className="px-6 py-5">{i.detail}</td>
                <td className="space-x-4 px-6 py-5 whitespace-nowrap">
                  <button type="button" className={action} onClick={() => setEditing(i)}>Edit</button>
                  <button type="button" className={action} onClick={() => confirm(`Delete "${i.title}"?`) && setItems(items.filter((x) => x.id !== i.id))}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function AdminPanel() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Events");
  const [content, setContent] = useState(seed);
  const [people, setPeople] = useState(users);
  const [months, setMonths] = useSaved("calendar-months", DEFAULT_MONTHS);
  const update = (id: number, change: Partial<User>) => setPeople(people.map((p) => (p.id === id ? { ...p, ...change } : p)));

  return (
    <>
      <p className="mb-6 rounded-2xl bg-mist px-5 py-4 text-sm text-slate">Preview: changes are not saved and reset on reload. Add sign-in and role checks before using real data.</p>
      <div className="mb-8 flex w-fit max-w-full flex-wrap gap-1 rounded-3xl bg-mist p-1">
        {tabs.map((t) => (
          <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className="rounded-full px-5 py-2.5 text-sm font-semibold aria-pressed:bg-navy aria-pressed:text-white">{t}</button>
        ))}
      </div>
      {tab === "Calendar" ? (
        <label className="block max-w-sm text-sm font-semibold">
          Months members can view
          <select value={months} onChange={(e) => setMonths(Number(e.target.value))} className="mt-2 h-12 w-full rounded-xl border border-navy/15 bg-white px-4 font-normal">
            {[1, 2, 3].map((n) => <option key={n} value={n}>{n} {n === 1 ? "month" : "months"}, from January 2027</option>)}
          </select>
          <span className="mt-2 block text-xs font-normal text-slate">Saved in this browser only until there is a backend.</span>
        </label>
      ) : tab !== "Users" ? (
        <Manager key={tab} kind={tab} items={content[tab]} setItems={(items) => setContent({ ...content, [tab]: items })} />
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-mist"><tr>{["Name", "Email", "Role", "Status", "Actions"].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-line">
              {people.map((p) => (
                <tr key={p.id}>
                  <td className="px-6 py-5 font-semibold">{p.name}</td>
                  <td className="px-6 py-5">{p.email}</td>
                  <td className="px-6 py-5">{p.role}</td>
                  <td className="px-6 py-5">{p.active ? "Active" : "Deactivated"}</td>
                  <td className="space-x-4 px-6 py-5 whitespace-nowrap">
                    <button type="button" className={action} onClick={() => update(p.id, { role: p.role === "Admin" ? "Member" : "Admin" })}>{p.role === "Admin" ? "Demote" : "Promote to Admin"}</button>
                    <button type="button" className={action} onClick={() => (!p.active || confirm(`Deactivate ${p.name}? They will no longer be able to sign in.`)) && update(p.id, { active: !p.active })}>{p.active ? "Deactivate" : "Reactivate"}</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
