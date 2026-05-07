# Architecture

Outreach Command 360 is a compliance-first monorepo organized around four execution surfaces:

1. `frontend/` — Next.js command center for campaign, deliverability, and AI visibility
2. `backend/` — Express API for domains, senders, campaigns, analytics, and webhook endpoints
3. `worker/` — dispatch and pacing engine that simulates queue-based sender release
4. `packages/shared/` — reusable contracts, seeded data, lead scoring, and routing logic

## Runtime model

- Operators access the frontend control room.
- The frontend can be served independently and uses the shared demo snapshot for deterministic build stability.
- The backend exposes `/api` endpoints for campaign orchestration and `/webhooks/n8n/*` entrypoints.
- The worker converts sender health, domain posture, and campaign volume into dispatch recommendations.
- NGINX routes app traffic to the frontend and webhook/API traffic to the backend.

## Delivery posture

The platform intentionally emphasizes:

- sender health visibility
- domain verification posture
- suppression-minded automation
- staged, warmed sending rather than indiscriminate blasting

This repo demonstrates the architecture and UX for a production platform without pretending to be a live spam bot.
