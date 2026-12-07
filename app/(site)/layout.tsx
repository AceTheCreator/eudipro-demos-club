import Link from "next/link";
import { Icon } from "@/app/icons";
import { Logo } from "@/app/logo";

/** Header and footer of the event site; the intro at / has neither. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="site-header">
        <Logo />
        <nav className="site-nav" aria-label="Main">
          <Link href="/club#lineup">Lineup</Link>
          <Link href="/club#tickets">Tickets</Link>
          <Link href="/club#venue">Venue</Link>
        </nav>
        <div className="site-header-right">
          <span className="pill">18+ · ID via EU Wallet</span>
          <Link href="/club#tickets" className="btn btn-ghost">
            Get tickets <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-top">
          <Logo />
          <nav className="footer-links" aria-label="Legal">
            <span>Impressum</span>
            <span>Datenschutz</span>
            <span>AGB</span>
            <span>Kontakt</span>
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="mono-s tertiary">© 2026 Urban Entertainment GmbH · Köpenicker Str. 112 · 10179 Berlin</p>
          <p className="mono-s tertiary verified-by">
            <Icon name="shield" size={14} /> Age verification via EU Digital Identity Wallet
          </p>
        </div>
      </footer>
    </>
  );
}
