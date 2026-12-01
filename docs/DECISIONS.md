# Project decisions

## 2026-12-01 — Initial commercial focus
Decision: launch with Counter-Strike 1.6 and Counter-Strike 2 only.

Rationale: keep the initial game catalogue narrow enough to test hardware, support workflows, protection and provisioning properly. Do not add additional titles until the first two are reliable.

## 2026-12-01 — Brand direction
Decision: leave the company name undecided. Use a neutral internal working identity in the repository and staging UI.

Agreed direction:
- Developer-focused infrastructure company.
- Bold, powerful, technical visual identity — "gaming meets enterprise".
- Parent brand must support game hosting first and future VPS/dedicated/network products without a rebrand.

## 2026-12-01 — Launch posture
Decision: describe the project as pre-launch. Do not enable checkout or publish live claims until infrastructure and customer-operation launch gates are verified.

## 2026-12-01 — VPS expansion
Decision: treat general-purpose VPS as a later product. Use suitable bare-metal KVM infrastructure; do not assume nested virtualization inside a provider VM is permitted or supported.