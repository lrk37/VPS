import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page container">
      <div className="error-panel">
        <span className="eyebrow">ERROR 404</span>
        <h1>That route does not exist.</h1>
        <p className="muted">The page may have moved or the address may be incorrect.</p>
        <Link className="button" href="/">Return to overview</Link>
      </div>
    </section>
  );
}