# Launch gates

Do not enable checkout, describe a location as active, or promise a protection/SLA feature until the corresponding evidence exists.

## Infrastructure gate
- Written provider confirmation permits the intended game-server workloads and resale/hosting model.
- Written explanation of UDP/game-specific DDoS coverage, exclusions, maximum mitigation capacity (if published), escalation path and attack handling.
- Server specification, bandwidth limits, traffic policy, IP charges, renewal pricing and setup fees recorded.
- Remote management access restricted; host firewall and provider firewall reviewed.
- Monitoring and external backups configured and restore-tested.

## Game service gate
- CS 1.6 and CS2 installation/update/start/stop/restart workflows tested.
- Steam credentials/tokens, game server configuration and customer-provided files handled securely.
- Realistic player-count tests completed on target hardware.
- CPU/RAM/disk/network usage recorded under load.
- Container limits and node capacity documented; leave headroom for spikes and host processes.
- Provider-approved test procedure used for any attack/mitigation validation.

## Customer and commerce gate
- Registration, login, password reset and session handling reviewed.
- Every customer operation checks server ownership and authorization.
- Payment webhooks verify signatures and are idempotent.
- Provisioning jobs tolerate retries and failures without duplicate or orphaned resources.
- Cancellation, refunds, payment failures and suspension flows tested.
- Terms, privacy, AUP, refund and abuse-reporting policies published.
- Support hours and expected response targets stated honestly.

## Public claims gate
- Only deployed locations shown as available.
- No uptime percentage or SLA without monitoring history and an operational response plan.
- No dedicated-core wording unless physical CPU reservation is demonstrated.
- No DDoS claim broader than provider-confirmed coverage.
- No customer counts, testimonials or benchmarks without verifiable evidence.

## General-purpose VPS gate
- Bare-metal provider explicitly permits virtualization and resale.
- KVM hardware virtualization tested on the actual host.
- VM provisioning, console, reinstall, network/IP controls, resource isolation and backups tested.
- Host/node failure recovery, abuse workflow and customer support model documented.