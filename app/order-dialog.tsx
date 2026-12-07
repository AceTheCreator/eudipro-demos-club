"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Icon } from "./icons";

/** Opens its content as a modal dialog over the event page; closing returns to the plain page. */
export function OrderDialog({ children, labelledBy }: { children: React.ReactNode; labelledBy: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  const close = () => router.replace("/club", { scroll: false });

  return (
    <dialog ref={ref} className="modal confirmation" aria-labelledby={labelledBy} onClose={close}>
      <button type="button" className="icon-btn confirmation-close" aria-label="Close" onClick={close}>
        <Icon name="close" size={18} />
      </button>
      {children}
    </dialog>
  );
}

/** "Download PDF": the browser's print dialog saves the ticket as a PDF. */
export function PrintButton() {
  return (
    <button type="button" className="btn btn-ghost btn-lg" onClick={() => window.print()}>
      Download PDF
    </button>
  );
}

export function BackButton() {
  const router = useRouter();
  return (
    <button type="button" className="btn btn-primary btn-lg" onClick={() => router.replace("/club", { scroll: false })}>
      Back to Neon Nights
    </button>
  );
}
