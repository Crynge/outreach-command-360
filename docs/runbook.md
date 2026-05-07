# Runbook

## Local start

1. `npm install`
2. `npm run audit`
3. `npm run dev -w @sameer/axiomreach-backend`
4. `npm run dev -w @sameer/axiomreach-frontend`

## Worker cycle

Run `node worker/dist/index.js` after build to generate `dispatch-report.json`.

## Deployment notes

- terminate SSL at NGINX or a managed load balancer
- connect real SMTP and AI providers through environment variables
- keep webhook auth and audit logging enabled by default
