import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-title">INFRASTRUCTURE PROJECT</div>
          <p>Developer-focused infrastructure. Counter-Strike hosting first; broader cloud products later.</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/pricing">Game hosting</Link>
          <Link href="/locations">Locations</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/status">Launch status</Link>
        </nav>
        <small>Pre-launch concept. No services are currently available for purchase.</small>
      </div>
    </footer>
  );
}