# API Reference

## `GET /api/health`
Returns API liveness, queue depth, and sender coverage.

## `GET /api/dashboard/summary`
Returns the full operator snapshot including KPIs, domains, campaigns, contacts, and sender routing.

## `POST /api/domains/verify`
Verifies or inserts a domain record.

```json
{
  "hostname": "new.brand-domain.com"
}
```

## `POST /api/campaigns`
Creates a draft campaign shell.

```json
{
  "name": "Europe founder sprint",
  "objective": "Reach ecommerce operators with a founder-led offer.",
  "targetRegion": "Europe",
  "dailyVolume": 220
}
```

## `POST /api/icebreakers/generate`
Generate a structured opener for a contact by `contactId`.

## `POST /webhooks/n8n/campaign-updates`
Accepts campaign state change events from automation systems.

## `POST /webhooks/n8n/lead-score-changes`
Accepts lead-score promotions or suppressions from automation systems.
