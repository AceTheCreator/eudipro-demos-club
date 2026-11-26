import Link from "next/link";
import { redirect } from "next/navigation";
import { currentPass } from "@/lib/age-pass";
import { event } from "@/lib/event";
import { Icon } from "../../icons";

export default async function Confirmed({ searchParams }: PageProps<"/tickets/confirmed">) {
  if (!(await currentPass())) redirect("/?age=required");
  const { order, quantity } = await searchParams;
  const count = typeof quantity === "string" ? quantity : "1";

  return (
    <main className="section page-narrow">
      <p className="mono-m accent">Order confirmed</p>
      <h1 className="display-xl confirmed-title">You’re in</h1>
      <article className="ticket-card">
        <div className="ticket-top">
          <div className="ticket-row">
            <span className="mono-s tertiary">Order</span>
            <span className="flag mono-s secondary">{count} × ticket</span>
          </div>
          <p className="display-m">{typeof order === "string" ? order : "—"}</p>
          <p className="body-s secondary">{event.name}, {event.date}</p>
          <p className="body-s secondary">Doors {event.doors} · {event.venue}, {event.address}</p>
        </div>
        <div className="perforation" />
        <div className="ticket-bottom">
          <p className="body-s secondary">Bring your wallet: we check age again at the door.</p>
          <Link href="/" className="btn btn-primary btn-lg">
            Back to the event <Icon name="arrow-right" size={20} />
          </Link>
        </div>
      </article>
    </main>
  );
}
