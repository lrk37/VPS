# Delivery roadmap

The project is intentionally staged. A product is not described as operational until its release gate passes.

## Phase 1 — Public website foundation
- [x] Establish the initial Next.js application structure.
- [x] Add draft CS 1.6 and CS2 catalogue data.
- [x] Mark regions as planned, not live.
- [x] Add launch-readiness status page.
- [ ] Run type-check and production build in CI.
- [ ] Review visual layout on desktop and mobile.
- [ ] Replace temporary working-label copy after the company name is approved.

**Exit gate:** successful production build, reviewed copy and a verified deployment target.

## Phase 2 — Infrastructure selection and staging
- [ ] Compare providers on total cost, CPU performance, storage, bandwidth, IPs, support and contract terms.
- [ ] Obtain written confirmation of permitted game hosting and CS 1.6/CS2 UDP DDoS coverage.
- [ ] Deploy one non-public staging host.
- [ ] Install Docker, Pterodactyl Panel and Wings using supported versions.
- [ ] Restrict management interfaces and databases to appropriate networks.
- [ ] Configure off-host backups, monitoring and alerting.

**Exit gate:** documented recovery, stable node operation and repeatable manual server deployment.

## Phase 3 — Game-server validation
- [ ] Validate CS 1.6 installation, updates, startup and plugin workflow.
- [ ] Validate CS2 installation, startup, token handling and realistic RAM usage.
- [ ] Test latency from target customer regions.
- [ ] Confirm firewall, allocations and upstream mitigation behaviour with the provider.
- [ ] Set node capacity from measurements, not theoretical slot counts.

**Exit gate:** repeatable tests, provider-confirmed protection scope and truthful published specifications.

## Phase 4 — Customer operations and commerce
- [ ] Select a payment provider supported in the registered business jurisdiction.
- [ ] Implement authentication and authorization.
- [ ] Implement product, order and subscription records.
- [ ] Implement signed, idempotent payment webhooks.
- [ ] Implement queue-backed provisioning with retries and compensation.
- [ ] Add terms, privacy, acceptable-use, refund and abuse-reporting processes.

**Exit gate:** sandbox purchase tests, security review and operating procedures.

## Phase 5 — Controlled beta
- [ ] Invite a small group of beta customers.
- [ ] Measure resource usage, network performance, support load and churn.
- [ ] Test backup restoration and incident handling.
- [ ] Enable public checkout only after launch gates pass.

## Phase 6 — General-purpose VPS
- [ ] Validate demand and sustainable game-hosting margin first.
- [ ] Procure bare metal with explicit virtualization/resale permission.
- [ ] Deploy Proxmox/KVM on bare metal.
- [ ] Implement VM provisioning, console, reinstall, IP management, backups and abuse controls.
- [ ] Launch a limited Linux VPS beta.

Nested KVM inside an ordinary provider VM is not assumed to be supported. Obtain explicit authorization and verify it before designing around it.