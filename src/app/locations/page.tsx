import type { Metadata } from "next";
import { LOCATIONS } from "@/data/locations";

export const metadata: Metadata = { title: "Planned locations" };

export default function LocationsPage() {
  return <section className="page container">
    <div className="page-intro"><span className="eyebrow">REGIONAL ROADMAP</span><h1>Planned locations</h1><p>These cities are candidates for the first deployment. No live node or service availability is represented here. Final locations depend on provider terms, network quality, DDoS coverage and measured latency.</p></div>
    <div className="location-grid">{LOCATIONS.map((location) => <article className="location-card" key={location.code}><span className="location-code">{location.code} · PLANNED</span><h2>{location.city}, {location.country}</h2><p>{location.note}</p></article>)}</div>
  </section>;
}