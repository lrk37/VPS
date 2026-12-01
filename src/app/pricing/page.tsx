import type { Metadata } from "next";
import { PlanCard } from "@/components/plan-card";
import { PLANS } from "@/data/products";

export const metadata: Metadata = { title: "Game hosting plans" };

export default function PricingPage() {
  const cs16 = PLANS.filter((plan) => plan.game === "cs16");
  const cs2 = PLANS.filter((plan) => plan.game === "cs2");

  return (
    <section className="page container">
      <div className="page-intro">
        <span className="eyebrow">DRAFT CATALOGUE</span>
        <h1>Counter-Strike game hosting</h1>
        <p>The first planned catalogue contains only Counter-Strike 1.6 and Counter-Strike 2. These draft plans are not for sale. Pricing, memory targets, storage and capacity must be validated against selected hardware and realistic game-server benchmarks.</p>
      </div>
      <h2>Counter-Strike 1.6</h2>
      <div className="plan-grid">{cs16.map((plan) => <PlanCard key={plan.id} plan={plan} />)}</div>
      <h2 style={{ marginTop: 48 }}>Counter-Strike 2</h2>
      <div className="plan-grid">{cs2.map((plan) => <PlanCard key={plan.id} plan={plan} />)}</div>
      <div className="callout">
        <strong>Important:</strong> Slot counts are proposed limits, not a guarantee of performance at maximum occupancy. RAM and storage are draft targets. No dedicated physical CPU cores, uptime SLA or specific DDoS mitigation coverage are currently promised. No checkout is enabled.
      </div>
    </section>
  );
}