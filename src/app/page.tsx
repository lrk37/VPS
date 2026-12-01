import Link from "next/link";
import { ArrowRight, Cpu, Gamepad2, Network, ShieldCheck, Server, TerminalSquare } from "lucide-react";

const products = [
  { icon: Gamepad2, title: "Game server hosting", body: "The first release is limited to Counter-Strike 1.6 and Counter-Strike 2. We will add other titles only after their performance and support requirements are understood." },
  { icon: Server, title: "Cloud VPS", body: "A future product line for developers who need isolated Linux environments, root access and clearly defined compute resources." },
  { icon: Network, title: "Dedicated infrastructure", body: "Bare-metal and networking services are planned as the platform grows and operating capacity becomes proven." }
];

export default function HomePage() {
  return <>
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Developer-focused infrastructure · in preparation</span>
          <h1>Built for the workload.<br /><span>Ready for what’s next.</span></h1>
          <p>We are building an infrastructure company with a focused first step: reliable hosting for Counter-Strike 1.6 and Counter-Strike 2 communities. The longer-term roadmap includes cloud VPS and dedicated infrastructure, introduced only when the operational foundation is ready.</p>
          <div className="actions">
            <Link href="/pricing" className="button">Explore draft CS plans <ArrowRight size={16} /></Link>
            <Link href="/status" className="text-link">View launch status</Link>
          </div>
          <p className="hero-note">Pre-launch project. No services are currently available for purchase. Product specifications, prices and regions remain subject to validation.</p>
        </div>
        <aside className="system-card" aria-label="Project readiness overview">
          <div className="system-head"><span>PLATFORM / OVERVIEW</span><span>PREVIEW</span></div>
          <div className="system-state"><div className="state-line"><i /> BUILD PHASE</div><strong>Infrastructure validation</strong><small>Before public orders or production workloads</small></div>
          <div className="metrics">
            <div className="metric"><span>INITIAL TITLES</span><strong>02</strong><small>CS 1.6 · CS2</small></div>
            <div className="metric"><span>FUTURE PRODUCTS</span><strong>02+</strong><small>VPS · Bare metal</small></div>
          </div>
          <div className="system-checks">
            <div className="check"><span>Validate node hardware</span><b>IN PROGRESS</b></div>
            <div className="check"><span>Confirm game DDoS coverage</span><b>PENDING</b></div>
            <div className="check"><span>Run controlled beta</span><b>PENDING</b></div>
          </div>
        </aside>
      </div>
    </section>
    <section className="section container">
      <div className="section-head"><div><span className="eyebrow">PRODUCT ROADMAP</span><h2>One infrastructure platform.<br />Multiple workloads.</h2></div><p>We are starting with a narrow, testable product. The same parent platform can expand into cloud and dedicated infrastructure later.</p></div>
      <div className="product-grid">
        {products.map(({ icon: Icon, title, body }) => <article className="product-card" key={title}><Icon size={22} aria-hidden="true" /><h3>{title}</h3><p>{body}</p></article>)}
      </div>
      <div className="callout"><ShieldCheck size={17} style={{ display: "inline", verticalAlign: "middle", marginRight: 9 }} aria-hidden="true" /> Performance, uptime and DDoS claims will be published only after infrastructure tests and provider confirmation.</div>
    </section>
    <section className="section container">
      <div className="section-head"><div><span className="eyebrow">DESIGN PRINCIPLE</span><h2>Good infrastructure is proven,<br />not promised.</h2></div><p>Clear resource limits, transparent network protection, documented recovery and support processes matter more than a long list of unverified features.</p></div>
      <div className="product-grid">
        <article className="product-card"><Cpu size={22} aria-hidden="true" /><h3>Measured performance</h3><p>Publish the hardware, resource limits and test results behind each product before accepting orders.</p></article>
        <article className="product-card"><ShieldCheck size={22} aria-hidden="true" /><h3>Protection explained</h3><p>Describe DDoS coverage by provider, protocol and limitation rather than using vague security claims.</p></article>
        <article className="product-card"><TerminalSquare size={22} aria-hidden="true" /><h3>Useful control</h3><p>Build a practical control panel with console, files, lifecycle controls and clear support paths.</p></article>
      </div>
    </section>
  </>;
}