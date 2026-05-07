# API Reference

## `GET /api/health`
Returns API liveness, queue depth, sender coverage, and connected integration count.

## `GET /api/dashboard/summary`
Returns the full operator snapshot including KPIs, domains, campaigns, contacts, integrations, funnels, routing, and scale topology.

## `POST /api/domains/verify`
Verifies or inserts a domain record.

```json
{
  "hostname": "new.brand-domain.com"
}
```

## `POST /api/campaigns`
Creates a draft campaign shell and attaches a funnel.

```json
{
  "name": "Europe founder sprint",
  "objective": "Reach ecommerce operators with a founder-led offer.",
  "targetRegion": "Europe",
  "dailyVolume": 220,
  "funnelId": "fnl_01"
}
```

## `GET /api/integrations`
Lists the integration mesh with status, sync mode, health score, and use case.

## `POST /api/integrations/test`
Pings or rechecks an integration state.

```json
{
  "integrationId": "int_01"
}
```

## `GET /api/funnels`
Returns available logical funnels with steps, logic groups, and connected systems.

## `POST /api/funnels/evaluate`
Evaluates a funnel against a contact and returns matched rules plus an HTML preview.

```json
{
  "funnelId": "fnl_01",
  "contactId": "ct_03"
}
```

## `GET /api/scale/topology`
Returns queue-lane topology and regional shard planning.

## `POST /api/icebreakers/generate`
Generate a structured opener for a contact by `contactId`.

## `POST /webhooks/n8n/campaign-updates`
Accepts campaign state change events from automation systems.

## `POST /webhooks/n8n/lead-score-changes`
Accepts lead-score promotions or suppressions from automation systems.
