import type { Metadata } from "next";

export const metadata: Metadata = { title: "Launch status" };

const checks = [
  { title: "Public website and draft catalogue", detail: "Initial website structure and draft game plans are in place.", state: "IN PROGRESS" },
  { title: "Infrastructure provider selection", detail: "Provider cost, game-hosting permission and upstream DDoS coverage still need written confirmation.", state: "PENDING" },
  { title: "Game node and control panel", detail: "No production node, Pterodactyl Panel or Wings deployment is currently live.", state: "NOT STARTED" },
  { title: "Customer accounts and payments", detail: "Authentication, subscriptions, checkout and refunds are not implemented.", state: "NOT STARTED" },
  { title: "Controlled beta", detail: "A beta will begin only after the infrastructure and operational launch gates pass.", state: "NOT STARTED" }
];

export default function StatusPage() {
  return <section className="page container">
    <div className="page-intro"><span className="eyebrow">TRANSPARENCY</span><h1>Launch status</h1><p>This page describes the project's actual readiness. No customer-facing hosting service is currently operating, and there is no live uptime or latency measurement to report.</p></div>
    <div className="status-list">{checks.map((item, index) => <article className="status-row" key={item.title}><div><strong>0{index + 1} · {item.title}</strong><p>{item.detail}</p></div><span className="status-tag">{item.state}</span></article>)}</div>
  </section>;
}