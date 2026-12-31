"use client";

import { type ReactNode, useEffect, useRef } from "react";

// Phones: a sheet rising from the bottom edge. md and up: a large landscape window with the photo on the left.
export default function DetailDialog({ image, labelledBy, onClose, action, children }: { image: string; labelledBy: string; onClose: () => void; action: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={onClose}
      // A click on the dialog element itself is a click on the backdrop.
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="sheet mx-0 mt-auto mb-0 h-[92dvh] max-h-none w-full max-w-none overflow-hidden rounded-t-[28px] bg-white p-0 text-left text-navy backdrop:bg-navy-deep/70 md:m-auto md:h-[min(860px,92dvh)] md:w-[min(1400px,calc(100%-48px))] md:rounded-[32px]"
    >
      <div className="flex h-full flex-col">
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain md:grid md:grid-cols-2 md:grid-rows-[minmax(0,1fr)] md:overflow-hidden">
          <div className="relative h-60 md:h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
            <span aria-hidden className="absolute top-3 left-1/2 h-1.5 w-12 -translate-x-1/2 rounded-full bg-white/80 md:hidden" />
          </div>
          <div className="relative -mt-6 rounded-t-3xl bg-white px-5 pt-6 pb-8 md:mt-0 md:min-h-0 md:overflow-y-auto md:rounded-none md:px-12 md:pt-12 md:pb-32">
            {children}
          </div>
        </div>
        <div className="border-t border-line bg-white px-5 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] md:absolute md:right-0 md:bottom-0 md:w-1/2 md:px-12 md:py-5">
          {action}
        </div>
      </div>
      <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="absolute top-4 right-4 grid size-11 place-items-center rounded-full border border-line bg-white shadow md:top-6 md:right-6">✕</button>
    </dialog>
  );
}
