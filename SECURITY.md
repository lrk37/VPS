# Security policy

This project is pre-launch and does not currently operate customer production services.

## Reporting
Do not include real credentials, customer data or exploit payloads in public issues. Until a dedicated security contact is published, report suspected repository vulnerabilities through a private channel to the repository owner.

## Secret handling
- Never commit .env or .env.* files. .env.example may contain placeholders only.
- Never commit Pterodactyl API keys, session secrets, database credentials, payment-provider keys, SMTP credentials, backups or database files.
- Use least-privilege service credentials and rotate credentials after suspected exposure.
- Keep secrets server-side and out of browser bundles and logs.

## Before production
Complete authentication/session review, authorization and ownership checks, rate limiting, payment-webhook signature validation, input validation, audit logging, backup recovery tests and provider abuse procedures.