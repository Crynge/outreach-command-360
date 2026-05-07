# Architecture

AxiomReach Hyperflow is a compliance-first monorepo organized around four execution surfaces:

1. `frontend/` - Next.js command center for campaign, integration, funnel, and deliverability visibility
2. `backend/` - Express API for domains, senders, campaigns, integrations, funnels, analytics, and webhook endpoints
3. `worker/` - dispatch and pacing engine that models queue shards, regional scale lanes, and funnel attachment
4. `packages/shared/` - reusable contracts, seeded data, lead scoring, logical operator evaluation, and HTML email rendering

## Runtime model

- Operators access the frontend control room.
- The frontend can be served independently and uses a deterministic shared snapshot for stable builds.
- The backend exposes `/api` endpoints for campaigns, integrations, funnel logic, and topology visibility plus `/webhooks/n8n/*` automation entrypoints.
- The worker converts sender health, domain posture, and funnel assignments into dispatch recommendations and queue reports.
- NGINX routes app traffic to the frontend and webhook/API traffic to the backend.

## Hyperflow concepts

### 1. Integration mesh

The platform models delivery, CRM, enrichment, automation, AI, and warehouse providers as first-class nodes with health, sync mode, and use-case metadata.

### 2. Logical funnels

Funnels can combine nested condition groups using:

- `all`
- `any`
- `not`

This allows operators to branch sequences by lead score, role, engagement state, geography, or event context.

### 3. HTML funnel rendering

Email steps contain reusable content sections that can be rendered into branded HTML previews, making the repo useful for both logic design and message composition.

### 4. Scale topology

Regional queue lanes model:

- queue names
- concurrency
- hourly capacity
- integration dependencies
- operator intent

## Delivery posture

The platform intentionally emphasizes:

- sender health visibility
- domain verification posture
- suppression-minded automation
- staged, warmed sending rather than indiscriminate blasting

This repo demonstrates a production-shaped outbound operating system without pretending to be a live spam bot.
