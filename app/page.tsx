import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Icon } from "./icons";
import { Logo } from "./logo";

export const metadata: Metadata = {
  title: "NEON NIGHTS · EUDIPLO demo",
  description: "Demo: an 18+ club night that checks age with the EU Digital Identity Wallet and learns nothing else.",
};

const tape = ["18+ only", "Age check via EU Digital Identity Wallet", "No name. No birthday. Just 18+"];

/** Intro of the demo: what it shows, then into the club. */
export default async function Intro() {
  await connection(); // read the URLs at request time, not at build time
  const hubUrl = process.env.DEMO_HUB_URL ?? "http://localhost:3003";
  const nextUrl = process.env.NEXT_DEMO_URL ?? "http://localhost:3002";
  const govUrl = process.env.DEMO_GOV_URL ?? "http://localhost:3000";

  return (
    <main className="intro">
      <div className="intro-beams" aria-hidden="true" />
      <header className="intro-top">
        <Logo href="/" />
        <p className="intro-step">EUDIPLO demo 02 / 03</p>
      </header>

      <div className="intro-body">
        <div className="intro-title-box">
          <h1 className="intro-title">
            <span className="intro-neon">Neon</span>
            <span className="intro-nights">Nights</span>
            <span className="intro-badge" aria-hidden="true">
              <span>18+</span>
              <small>AB 18</small>
            </span>
          </h1>
        </div>

        <div className="intro-aside">
          <p className="intro-kicker">Age verification</p>
          <p className="intro-lead">
            Tickets unlock only after one scan with the EU Digital Identity Wallet — the club learns “over 18,” and
            nothing else.
          </p>
          <div className="intro-test">
            <p className="intro-test-title">Before you start · a test PID from Demo Government</p>
            <ul>
              <li>
                <b aria-hidden="true">✓</b>
                <span>
                  <strong>To pass:</strong> a person aged 18 or over, e.g. “Fill Adult”
                </span>
              </li>
              <li>
                <b aria-hidden="true">✕</b>
                <span>
                  <strong>To fail:</strong> a person under 18, e.g. “Fill Minor”
                </span>
              </li>
            </ul>
            <a href={govUrl}>
              Get a test PID at Demo Government <Icon name="arrow-right" size={14} />
            </a>
          </div>
          <p className="intro-note">A demonstration experience by Open Elements · Built on EUDIPLO · Not a real club</p>
          <Link href="/club" className="intro-cta">
            Enter the club <Icon name="arrow-right" size={24} />
          </Link>
          <nav className="intro-links" aria-label="Demos">
            <a href={hubUrl}>
              <span className="intro-back">
                <Icon name="arrow-right" size={16} />
              </span>
              Back to overview
            </a>
            <a href={nextUrl}>
              Next: The Pearls <Icon name="arrow-right" size={16} />
            </a>
          </nav>
        </div>
      </div>

      <div className="intro-tape" aria-hidden="true">
        <div className="intro-tape-track">
          {[0, 1, 2, 3].map((n) => (
            <span key={n}>
              {tape.map((t) => (
                <span key={t}>
                  {t} <b>✕</b>{" "}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}
