import { cookies } from "next/headers";
import Link from "next/link";
import { currentPass, PASS_LIFETIME_SECONDS } from "@/lib/age-pass";
import { event, tiers } from "@/lib/event";
import { getOrder, ORDER_COOKIE } from "@/lib/orders";
import AgeGate from "@/app/age-gate";
import { Icon } from "@/app/icons";
import OrderConfirmation from "@/app/order-confirmation";
import TicketShop from "@/app/ticket-shop";

const notices: Record<string, string> = {
  required: "Please verify your age first.",
  failed: "We couldn't verify your age.",
};

const sets = [
  { time: "23:00 — 01:00", artist: "Mila Kováč", city: "Prague", genre: "Hypnotic techno" },
  { time: "01:00 — 03:30", artist: "Oskar Lindqvist", city: "Stockholm", genre: "Industrial · EBM" },
  { time: "03:30 — 06:00", artist: "Nadia Ferré", city: "Lyon", genre: "Acid · Electro" },
  { time: "06:00 — open end", artist: "Kalt & Klar", city: "Berlin", genre: "Live hardware set", tag: "Live · Closing", last: true },
];

const tape1 = "Neon Nights  ✕  Halle Ost Berlin  ✕  12.12.26  ✕  Doors 23:00  ✕";
const tape2 = "18+ only  ✕  Age check via EU Digital Identity Wallet  ✕  No name. No birthday. Just 18+  ✕";

export default async function Home({ searchParams }: PageProps<"/club">) {
  const pass = await currentPass();
  const params = await searchParams;
  const notice = typeof params.age === "string" ? notices[params.age] : undefined;
  const ticketsHref = "#tickets";
  // The confirmation opens only in the browser that placed the order.
  const orderId = typeof params.order === "string" ? params.order : undefined;
  const order = orderId && (await cookies()).get(ORDER_COOKIE)?.value === orderId ? getOrder(orderId) : undefined;
  const verifiedAt =
    pass &&
    new Date((pass.exp - PASS_LIFETIME_SECONDS) * 1000).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Berlin",
    });

  return (
    <main>
      <section className="hero" aria-labelledby="event-title">
        <div className="poster-meta mono-s secondary">
          <span>Urban Entertainment presents</span>
          <span>Vol. 07 — Winter series</span>
          <span>52.5089° N 13.4231° E</span>
        </div>

        <div className="hero-body">
          <h1 id="event-title" className="poster-title" aria-label="Neon Nights">
            <span className="poster-neon" aria-hidden="true">NEON</span>
            <span className="poster-nights" aria-hidden="true">NIGHTS</span>
          </h1>
          <div className="sticker" aria-hidden="true">
            <span className="sticker-18">18+</span>
            <span className="sticker-sub">Ab 18 · Keine Ausnahme</span>
          </div>
          <div className="teaser">
            <p className="mono-s accent">Line-up</p>
            <ul>
              {event.lineup.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="facts" id="venue">
          <div className="fact">
            <dt className="mono-s secondary"><Icon name="ticket" size={16} /> Date</dt>
            <dd className="fact-big">{event.dateShort}</dd>
            <dd className="body-s secondary">{event.date}</dd>
          </div>
          <div className="fact">
            <dt className="mono-s secondary"><Icon name="clock" size={16} /> Doors</dt>
            <dd className="fact-big">{event.doors}</dd>
            <dd className="body-s secondary">{event.doorsNote}</dd>
          </div>
          <div className="fact">
            <dt className="mono-s secondary"><Icon name="pin" size={16} /> Venue</dt>
            <dd className="fact-big">{event.venue}</dd>
            <dd className="body-s secondary">{event.address}</dd>
          </div>
          <div className="fact fact-cta">
            <Link href={ticketsHref} className="btn btn-primary btn-lg">
              Get tickets <Icon name="arrow-right" size={20} />
            </Link>
            <p className="body-s secondary">From €{event.priceEur} · 18+ only · Age check via EU Wallet</p>
          </div>
        </dl>

        <div className="tapes" aria-hidden="true">
          <div className="tape tape-outline"><span>{`${tape1} `.repeat(5)}</span></div>
          <div className="tape tape-solid"><span>{`${tape2} `.repeat(5)}</span></div>
        </div>
      </section>

      <section className="section" id="lineup" aria-labelledby="lineup-title">
        <div className="section-head">
          <div className="section-title">
            <span className="mono-m accent">02 /</span>
            <h2 id="lineup-title" className="display-xl">Lineup</h2>
          </div>
          <p className="body-l secondary section-note">
            Four artists, one room, no phones on the floor.<br />
            Sound until the sun is up — and a little beyond.
          </p>
        </div>
        <ol className="lineup">
          {sets.map((set) => (
            <li key={set.artist} className={set.last ? "set set-last" : "set"}>
              <div className="set-time mono-m">
                <span className={set.last ? "accent" : undefined}>{set.time}</span>
                <span className="mono-s tertiary">Sat → Sun</span>
              </div>
              <p className={set.last ? "set-name set-name-outline" : "set-name"}>{set.artist}</p>
              <div className="set-meta">
                <strong>{set.city}</strong>
                <span className="body-s secondary">{set.genre}</span>
                {set.tag && <span className="tag">{set.tag}</span>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section section-raised" id="tickets" aria-labelledby="tickets-title">
        <div className="section-head">
          <div className="section-title">
            <span className="mono-m accent">03 /</span>
            <h2 id="tickets-title" className="display-xl">Tickets</h2>
          </div>
          {pass ? (
            <p className="chip chip-ok mono-s">
              <Icon name="check" size={16} /> 18+ verified via EU Wallet
            </p>
          ) : (
            <p className="chip mono-s secondary">
              <Icon name="lock" size={16} /> Locked · age check required
            </p>
          )}
        </div>

        {notice && !pass && (
          <p className="notice" role="alert">
            <Icon name="alert" size={18} /> {notice}
          </p>
        )}

        {pass && verifiedAt ? (
          <TicketShop verifiedAt={verifiedAt} />
        ) : (
          <div className="gate-stage">
            <div className="cards locked" aria-hidden="true">
              {tiers.map((tier) => (
                <article key={tier.name} className="ticket-card">
                  <div className="ticket-top">
                    <div className="ticket-row">
                      <span className="mono-s tertiary">{tier.no}</span>
                      {"flag" in tier && <span className="flag mono-s secondary">{tier.flag}</span>}
                    </div>
                    <h3 className="display-m">{tier.name}</h3>
                    <p className="body-s secondary">{tier.blurb}</p>
                    <ul className="perks">
                      {tier.perks.map((perk) => (
                        <li key={perk}><Icon name="check" size={16} /> {perk}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="perforation" />
                  <div className="ticket-bottom">
                    <div>
                      <p className="price blurred">€{tier.priceEur}</p>
                      <p className="mono-s tertiary">incl. 19% VAT</p>
                    </div>
                    <span className="btn btn-ghost btn-static"><Icon name="lock" size={18} /> Locked</span>
                  </div>
                </article>
              ))}
            </div>
            <AgeGate />
          </div>
        )}

        <p className="mono-s tertiary">18+ only. That’s the house rule at {event.venue} — at the door and online.</p>
      </section>

      {order && <OrderConfirmation order={order} />}
    </main>
  );
}
