"use client";

import { type ChangeEvent, useState } from "react";
import { type Content, useContent } from "@/lib/content";
import { btn } from "../ui";
import { type Field, Fields, type Values } from "./fields";
import { Bar, card, CardHead, PageHead } from "./ui";

const fields: Field[] = [
  { key: "calendarStart", label: "First month on the calendar", type: "month", required: true },
  { key: "calendarMonths", label: "Months members can view", type: "select", options: [1, 2, 3] },
];

const lists = ["events", "projects", "sessions", "members", "announcements", "rsvps", "requests", "teams", "teamRequests", "notices", "tasks", "meetings", "resources"] as const;

// A light check that an imported file has the right shape before it replaces anything.
function valid(data: unknown): data is Partial<Content> {
  if (!data || typeof data !== "object" || Array.isArray(data)) return false;
  return Object.entries(data).every(([key, value]) => {
    if ((lists as readonly string[]).includes(key)) return Array.isArray(value) && value.every((v) => v && typeof v === "object" && typeof v.id === "number");
    return key === "settings" && Boolean(value) && typeof value === "object";
  });
}

export default function SettingsEditor() {
  const { content, changes, save, replace } = useContent();
  const [draft, setDraft] = useState<Values | null>(null);
  const [status, setStatus] = useState("");
  const value = draft ?? (content.settings as Values);
  // Browsers allow roughly 5 million characters of storage for a site.
  const used = Object.keys(changes).length ? JSON.stringify(changes).length : 0;
  const percent = Math.min(100, Math.ceil((used / 5_000_000) * 100));

  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(content, null, 2)], { type: "application/json" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: "hub-content.json" });
    link.click();
    URL.revokeObjectURL(url);
  }

  async function restore(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const data: unknown = JSON.parse(await file.text());
      if (!valid(data)) throw new Error();
      if (!confirm("Replace the current content with the content in this file?")) return;
      replace(data);
      setStatus("✓ Content imported");
    } catch {
      setStatus("That file could not be imported.");
    }
  }

  return (
    <>
      <PageHead title="Settings" text="Calendar and your content backup." />
      <div className="grid items-start gap-6 xl:grid-cols-3">
        <form
          className={`${card} xl:col-span-2`}
          onSubmit={(e) => {
            e.preventDefault();
            save("settings", value as Content["settings"]);
            setDraft(null);
            setStatus("✓ Saved in this browser");
          }}
        >
          <CardHead title="Calendar" text="Which months visitors and members see" />
          <div className="p-5">
            <Fields fields={fields} value={value} onChange={setDraft} />
            <button className={`${btn.navy} mt-6`}>Save settings</button>
          </div>
        </form>

        <div className="space-y-6">
          <section className={card}>
            <CardHead title="Storage" text="Space your edits take in this browser" />
            <div className="p-5">
              <Bar value={percent} label="Browser storage used" />
              <p className="mt-2 text-sm text-slate">About {percent}% used ({Math.round(used / 1000)} KB). Uploaded images take the most.</p>
            </div>
          </section>
          <section className={card}>
            <CardHead title="Backup" text="Keep a copy of your content" />
            <div className="flex flex-col gap-3 p-5">
              <button type="button" className={btn.navy} onClick={download}>Export content</button>
              <label className={`${btn.outline} cursor-pointer focus-within:border-navy`}>
                Import content
                <input type="file" accept="application/json,.json" onChange={restore} className="sr-only" />
              </label>
            </div>
          </section>
          <section className={`${card} border-red/30`}>
            <CardHead title="Reset" text="Go back to the original content" />
            <div className="p-5">
              <p className="text-sm text-slate">This removes all your edits. Export a copy first if you may want them.</p>
              <button type="button" className={`${btn.outline} mt-4 w-full !text-red-dark disabled:opacity-40`} disabled={!Object.keys(changes).length} onClick={() => confirm("Remove all your edits and go back to the original content? This cannot be undone unless you exported a copy.") && replace({})}>Reset all content</button>
            </div>
          </section>
          <p role="status" className="text-sm font-semibold">{status}</p>
        </div>
      </div>
    </>
  );
}
