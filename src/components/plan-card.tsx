import { Cpu, HardDrive, Users } from "lucide-react";
import type { GamePlan } from "@/data/products";
import { formatEuro } from "@/data/products";

export function PlanCard({ plan }: { plan: GamePlan }) {
  return (
    <article className="plan-card">
      <div className="plan-top"><span className="eyebrow">{plan.gameName}</span><span className="draft-pill">Draft plan</span></div>
      <h3>{plan.name}</h3>
      <p className="muted">{plan.summary}</p>
      <div className="price">{formatEuro(plan.monthlyPriceEur)} <small>/ month proposed</small></div>
      <div className="specs">
        <span><Users size={15} /> {plan.slots} slots</span>
        <span><Cpu size={15} /> {plan.memoryGb} GB RAM target</span>
        <span><HardDrive size={15} /> {plan.storageGb} GB storage target</span>
      </div>
      <p className="plan-footnote">Not orderable. Specifications and pricing require infrastructure validation.</p>
    </article>
  );
}