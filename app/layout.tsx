import type { Metadata } from "next";
import { Big_Shoulders, Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Icon } from "./icons";
import { Logo } from "./logo";
import "./globals.css";

// Variable font with the optical-size axis: "Big Shoulders Display" in Figma is opsz 72 (globals.css).
const display = Big_Shoulders({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  variable: "--font-display",
});
const sans = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "NEON NIGHTS · Urban Entertainment",
  description: "Techno all-nighter in Berlin. Tickets for guests aged 18 or over, age checked with your EU Digital Identity Wallet.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <header className="site-header">
          <Logo />
          <nav className="site-nav" aria-label="Main">
            <Link href="/#lineup">Lineup</Link>
            <Link href="/#tickets">Tickets</Link>
            <Link href="/#venue">Venue</Link>
          </nav>
          <div className="site-header-right">
            <span className="pill">18+ · ID via EU Wallet</span>
            <Link href="/#tickets" className="btn btn-ghost">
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
      </body>
    </html>
  );
}
