import Link from "next/link";
import { currentPass } from "@/lib/age-pass";
import { event } from "@/lib/event";
import AgeGate from "./age-gate";
import { Icon } from "./icons";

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

const tiers = [
  { no: "01 — Early", flag: "41 left", name: "Early Entry", blurb: "For the opening set and the shortest queue.", perks: ["Entry until 00:30", "Mobile ticket, no print"], price: "€16" },
  { no: "02 — Regular", flag: "Most picked", name: "Regular", blurb: "The full night, whenever you arrive.", perks: ["Entry all night", "One re-entry before 04:00"], price: "€22" },
  { no: "03 — Night+", name: "Night+", blurb: "All night, fast lane, coat sorted.", perks: ["Entry all night", "Fast lane at the door", "Cloakroom included"], price: "€34" },
];

const tape1 = "Neon Nights  ✕  Halle Ost Berlin  ✕  12.12.26  ✕  Doors 23:00  ✕";
const tape2 = "18+ only  ✕  Age check via EU Digital Identity Wallet  ✕  No name. No birthday. Just 18+  ✕";

export default async function Home({ searchParams }: PageProps<"/">) {
  const pass = await currentPass();
  const age = (await searchParams).age;
  const notice = typeof age === "string" ? notices[age] : undefined;
  const ticketsHref = pass ? "/tickets" : "#tickets";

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
          <p className="chip mono-s secondary">
            <Icon name={pass ? "check" : "lock"} size={16} />
            {pass ? "Unlocked · age verified" : "Locked · age check required"}
          </p>
        </div>

        {notice && !pass && (
          <p className="notice" role="alert">
            <Icon name="alert" size={18} /> {notice}
          </p>
        )}

        <div className="gate-stage">
          <div className="cards locked" aria-hidden="true">
            {tiers.map((tier) => (
              <article key={tier.name} className="ticket-card">
                <div className="ticket-top">
                  <div className="ticket-row">
                    <span className="mono-s tertiary">{tier.no}</span>
                    {tier.flag && <span className="flag mono-s secondary">{tier.flag}</span>}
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
                    <p className="price blurred">{tier.price}</p>
                    <p className="mono-s tertiary">incl. 19% VAT</p>
                  </div>
                  <span className="btn btn-ghost btn-static"><Icon name="lock" size={18} /> Locked</span>
                </div>
              </article>
            ))}
          </div>

          {pass ? (
            <div className="nudge">
              <span className="nudge-icon"><Icon name="check" size={28} /></span>
              <div className="nudge-copy">
                <p className="strong">Age verified (18+)</p>
                <p className="body-s secondary">We did not receive your name or birth date.</p>
              </div>
              <Link href="/tickets" className="btn btn-primary btn-lg">
                Get tickets <Icon name="arrow-right" size={20} />
              </Link>
            </div>
          ) : (
            <AgeGate />
          )}
        </div>

        <p className="mono-s tertiary">18+ only. That’s the house rule at {event.venue} — at the door and online.</p>
      </section>
    </main>
  );
}
