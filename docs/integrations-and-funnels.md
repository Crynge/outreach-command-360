# Integrations and Funnels

## Integration mesh

Hyperflow treats integrations as active operators, not static config rows.

Current seeded categories:

- CRM
- Delivery
- Automation
- AI
- Enrichment
- Warehouse

Every integration record tracks:

- health score
- sync mode
- throughput
- operational use case
- owning team

## Logical funnels

Funnels are built from:

- condition groups
- steps
- connected systems
- target markets

### Supported operators

- `all` - every child rule or group must match
- `any` - at least one child rule or group must match
- `not` - no child rule or group should match

### Supported comparisons

- `equals`
- `contains`
- `gte`
- `lte`
- `in`

## HTML email rendering

Email steps include reusable content blocks:

- eyebrow
- headline
- body
- bullet proof points
- CTA

The shared logic layer converts those blocks into a branded HTML preview so operators can reason about both sequence logic and message presentation.
