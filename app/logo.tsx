import Link from "next/link";

/** URBAN / Entertainment logo: pixel mark plus glitched wordmark. */
export function Logo({ href = "/club" }: { href?: string }) {
  return (
    <Link href={href} className="logo" aria-label="Urban Entertainment, home">
      <span className="logo-mark" aria-hidden="true" />
      <span className="logo-words" aria-hidden="true">
        <span className="logo-urban" data-text="URBAN">
          URBAN
        </span>
        <span className="logo-sub">Entertainment</span>
      </span>
    </Link>
  );
}
