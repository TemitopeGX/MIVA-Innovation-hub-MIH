"use client";

import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { btn } from "../ui";
import { type Field, Fields, FULL, tidy, type Values } from "./fields";

// The panel that slides in from the right. Every admin and team form opens in one.
export function SidePanel({ title, onClose, footer, children }: { title: string; onClose: () => void; footer?: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog ref={ref} onClose={onClose} aria-label={title} className="m-0 ml-auto h-dvh max-h-none w-full max-w-2xl bg-white p-0 text-navy backdrop:bg-navy-deep/60">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line px-5 py-4 md:px-8">
          <h2 className="text-xl font-bold">{title}</h2>
          <button type="button" onClick={close} aria-label="Close" className="grid size-10 place-items-center rounded-full border border-line">✕</button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 md:px-8">{children}</div>
        {footer && <div className="border-t border-line px-5 py-4 md:px-8">{footer}</div>}
      </div>
    </dialog>
  );
}

export default function Drawer<T extends Values & { id: number }>({ title, fields, item, saveLabel = "Save", note, onSave, onClose }: { title: string; fields: Field[]; item: T; saveLabel?: string; note?: string; onSave: (item: T) => boolean; onClose: () => void }) {
  const [draft, setDraft] = useState<Values>(item);
  const [error, setError] = useState("");
  const form = `drawer-${item.id}`;

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!onSave({ ...(tidy(draft) as T), id: item.id })) setError(FULL);
  }

  return (
    <SidePanel
      title={title}
      onClose={onClose}
      footer={
        <>
          {error && <p role="alert" className="mb-3 text-sm text-red-dark">{error}</p>}
          {note && <p className="mb-3 text-sm text-slate">{note}</p>}
          <div className="flex gap-3">
            <button form={form} className={btn.red}>{saveLabel}</button>
            <button type="button" className={btn.outline} onClick={onClose}>Cancel</button>
          </div>
        </>
      }
    >
      <form id={form} onSubmit={submit}>
        <Fields fields={fields} value={draft} onChange={setDraft} />
      </form>
    </SidePanel>
  );
}
