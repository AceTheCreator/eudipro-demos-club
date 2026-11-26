import Link from "next/link";
import { redirect } from "next/navigation";
import { currentPass } from "@/lib/age-pass";
import { event } from "@/lib/event";
import { Icon } from "../icons";
import { buyTickets } from "./actions";

/** Tickets unlocked + checkout. Rendered on the server only for browsers with a valid age pass. */
export default async function Tickets({ searchParams }: PageProps<"/tickets">) {
  if (!(await currentPass())) redirect("/?age=required");
  const { error } = await searchParams;

  return (
    <main className="section page-narrow">
      <Link href="/" className="back mono-s secondary">
        <span aria-hidden="true">←</span> {event.name}
      </Link>
      <div className="section-head">
        <div className="section-title">
          <span className="mono-m accent">03 /</span>
          <h1 className="display-xl">Tickets</h1>
        </div>
        <p className="chip chip-ok mono-s">
          <Icon name="check" size={16} /> Unlocked · age verified
        </p>
      </div>
      <p className="body-m secondary">Age verified (18+). We did not receive your name or birth date.</p>

      <form action={buyTickets} className="ticket-card checkout">
        <div className="ticket-top">
          <div className="ticket-row">
            <span className="mono-s tertiary">{event.dateShort} · {event.venue}</span>
            <span className="flag mono-s secondary">Max {event.maxPerOrder}</span>
          </div>
          <h2 className="display-m">Regular</h2>
          <p className="body-s secondary">The full night, whenever you arrive.</p>
          <label className="field">
            <span className="mono-s secondary">Tickets</span>
            <select name="quantity" defaultValue="1">
              {Array.from({ length: event.maxPerOrder }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} × €{event.priceEur} = €{n * event.priceEur}
                </option>
              ))}
            </select>
          </label>
          {error && (
            <p className="notice" role="alert">
              <Icon name="alert" size={18} /> Please choose between 1 and {event.maxPerOrder} tickets.
            </p>
          )}
        </div>
        <div className="perforation" />
        <div className="ticket-bottom">
          <p className="mono-s tertiary">Demo shop: no payment is taken.</p>
          <button type="submit" className="btn btn-primary btn-lg">
            Buy tickets <Icon name="arrow-right" size={20} />
          </button>
        </div>
      </form>
    </main>
  );
}
