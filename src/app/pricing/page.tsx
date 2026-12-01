import type { Metadata } from "next";
import { PlanCard } from "@/components/plan-card";
import { PLANS } from "@/data/products";

export const metadata: Metadata = { title: "Game hosting plans" };

export default function PricingPage() {
  const cs16 = PLANS.filter((plan) => plan.game === "cs16");
  const cs2 = PLANS.filter((plan) => plan.game === "cs2");
  return <section className="page container">
    <div className="page-intro"><span className="eyebrow">DRAFT CATALOGUE</span><h1>Game hosting plans</h1><p>These are draft product concepts retained from the earlier project archive. They are not for sale. Pricing, memory targets, storage and capacity must be validated against the selected hardware and real-world game-server benchmarks.</p></div>
    <h2>Counter-Strike 1.6</h2><div className="plan-grid">{cs16.map((plan) => <PlanCard key={plan.id} plan={plan} />)}</div>
    <h2 style={{ marginTop: 48 }}>Counter-Strike 2</h2><div className="plan-grid">{cs2.map((plan) => <PlanCard key={plan.id} plan={plan} />)}</div>
    <div className="callout">No checkout is enabled. Do not treat these draft prices or specifications as an offer or guaranteed allocation.</div>
  </section>;
}