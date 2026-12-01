# Infrastructure provider evaluation

This checklist is for comparing candidate providers for the initial Counter-Strike 1.6 and Counter-Strike 2 node. Do not select based only on advertised CPU/RAM or the headline monthly price.

## Required written answers before purchase

### Workload and contract
- Is hosting third-party customer game servers explicitly permitted?
- Is resale of game-server capacity permitted under the contract?
- Are public game servers and community servers allowed?
- Are there restrictions on Counter-Strike 1.6 or Counter-Strike 2?
- Are server rental, traffic, abuse and copyright complaints handled under a published policy?

### Network and DDoS protection
- Is UDP game traffic covered?
- Are Counter-Strike 1.6 and Counter-Strike 2 specifically recognized by the mitigation service?
- Is filtering performed upstream before traffic reaches the server interface?
- What attack types are covered: volumetric, protocol, reflection/amplification and application/game-layer?
- What are the published mitigation capacity and practical limitations?
- Are there per-attack, per-IP, per-incident or traffic charges?
- What happens when mitigation fails or an attack exceeds the service capability?
- Is there a 24/7 network operations escalation path?
- Can the provider explain how customer game ports and allocations are protected?

Do not describe eBPF or host firewall rules as a substitute for upstream mitigation. Host filtering cannot recover bandwidth already saturated before packets reach the host.

### Hardware and capacity
- Exact CPU model and generation?
- Dedicated physical server or virtual root server?
- Number of physical cores and SMT threads?
- Is CPU time shared, limited or reserved?
- RAM type, capacity and ECC status?
- NVMe model, endurance and RAID/storage layout?
- Network port speed and sustained bandwidth?
- Monthly traffic cap, fair-use policy and excess-traffic rate?
- IPv4 availability and recurring price?
- IPv6 support?
- Remote console/IPMI access?

### Commercial terms
- Monthly price excluding and including VAT?
- Setup fee?
- Contract term and cancellation notice?
- Renewal price?
- Additional IP and backup-storage cost?
- Refund or trial terms?
- Support response targets and support hours?

## Comparison worksheet

Copy one row per candidate and fill it only with provider-confirmed information.

| Criterion | Candidate A | Candidate B | Candidate C |
|---|---|---|---|
| Exact server SKU | | | |
| Bare metal or virtual | | | |
| CPU model | | | |
| Physical cores / threads | | | |
| RAM | | | |
| NVMe capacity/layout | | | |
| Location | | | |
| Bandwidth / traffic policy | | | |
| IPv4 monthly cost | | | |
| Game UDP DDoS coverage | | | |
| CS 1.6 explicitly supported | | | |
| CS2 explicitly supported | | | |
| Resale permitted | | | |
| Monthly total incl. add-ons | | | |
| Setup fee / contract term | | | |
| Evidence / support ticket | | | |

## Selection rule

Do not order a public production node until:
1. Resale and game workloads are permitted in writing.
2. The UDP/game DDoS scope and limitations are understood.
3. Total monthly cost fits the approved budget with a reserve.
4. Hardware is appropriate for the measured game workload.
5. A test plan and exit/cancellation path exist.

Prefer a provider with verifiable game-traffic protection over a cheaper machine with unclear mitigation.