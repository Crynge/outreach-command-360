# Outreach Command 360

![Stars](https://img.shields.io/github/stars/Crynge/outreach-command-360?style=flat-square) ![License](https://img.shields.io/github/license/Crynge/outreach-command-360?style=flat-square) ![CI](https://img.shields.io/github/actions/workflow/status/Crynge/outreach-command-360/ci.yml?style=flat-square&label=ci)

![Social Preview](docs/social-preview.png)

> Premium 360 cold email marketing platform branded around Sameer Alam: campaign command, AI icebreakers, sender routing, domain health, analytics, NGINX routing, n8n webhooks, and production-shaped docs.

**GitHub Search Keywords:** cold email platform, outbound email software, deliverability dashboard, sender rotation, AI icebreakers, lead scoring, email analytics, n8n webhook automation, Next.js email SaaS

<div align="center">

[Screenshots](#screenshots) | [Architecture](docs/architecture.md) | [API Reference](docs/api-reference.md) | [Deliverability Guide](docs/deliverability-guide.md) | [Runbook](docs/runbook.md) | [Audit](docs/final-audit.md) | [Authors](AUTHORS.md)

</div>

## Why this repo exists

Outreach Command 360 is a **compliance-first outbound operations starter** for teams that want one control surface for:

- campaign creation and daily pacing
- sender/domain health visibility
- AI-generated icebreakers with structured output
- lead scoring and prioritization
- analytics visibility for sent, delivered, clicked, and replied traffic
- NGINX and automation-friendly deployment surfaces

This repo is intentionally architected as a **serious monorepo starter**, not a one-file demo.

## Screenshots

![Outreach Command 360 dashboard](docs/screenshots/dashboard-home.png)
![Outreach Command 360 hero](docs/screenshots/dashboard-hero.png)
![Outreach Command 360 operations board](docs/screenshots/operations-board.png)

## Stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js App Router, TypeScript, Tailwind CSS |
| Backend | Express, TypeScript, structured API routes |
| Worker | Node.js worker with sender-release recommendations |
| Shared logic | Type contracts, scoring, routing, seed data |
| Infra | Docker Compose, NGINX, GitHub Actions |
| AI layer | Prompt templates + JSON schema validation |

## Monorepo layout

```text
outreach-command-360/
|-- frontend/             Next.js operator console
|-- backend/              API for campaigns, domains, analytics, webhooks
|-- worker/               Queue/dispatch reporting engine
|-- packages/shared/      Shared contracts, scoring, routing, demo data
|-- nginx/                Reverse-proxy routing
|-- infrastructure/       Docker Compose stack
|-- ai/                   Prompt contracts and schema validation
|-- n8n-integrations/     Webhook payload examples
|-- docs/                 Architecture, API, deliverability, runbook
`-- tests/                API and browser smoke coverage
```

## Core capabilities

- **Campaign command surface** with objective framing, region targeting, and live pacing cards
- **Deliverability board** for domain posture, tracking domains, and authentication status
- **Sender routing matrix** with recommended scale, steady, and cooldown states
- **AI icebreaker lab** using schema-validated personalization output
- **Lead priority layer** with weighted scoring and human-readable reason strings
- **n8n webhook compatibility** for campaign updates and lead-score change broadcasts

## Quick start

```bash
npm install
npm run audit
```

### Run locally

```bash
npm run dev -w @sameer/outreach-backend
npm run dev -w @sameer/outreach-frontend
```

### Worker cycle

```bash
npm run build -w @sameer/outreach-worker
node worker/dist/index.js
```

## Audit commands

```bash
npm run lint
npm run test
npm run build
```

Browser smoke and screenshot capture can be run after the app servers are live:

```bash
python -m playwright install chromium
python tests/browser_smoke.py
```

## Branding

This repo is presented as a public-facing flagship starter for **Sameer Alam / Crynge**. The voice, UI, and repo structure are tuned to look polished on GitHub and legible to operators, collaborators, and prospects.

## Compliance note

This project is positioned as a deliverability-aware outbound operations platform. It demonstrates domain health, sender pacing, and structured personalization patterns; it does **not** claim to be a bypass tool for abuse, phishing, or deceptive mass spam.

## License

MIT
