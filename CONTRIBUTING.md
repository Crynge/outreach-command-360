# Contributing

Thanks for your interest in improving Outreach Command 360.

## Workflow

1. Create a feature branch from `main`.
2. Keep commits scoped and descriptive: `feat:`, `fix:`, `docs:`, `perf:`, `chore:`.
3. Run `npm run audit` before opening a pull request.
4. Include screenshots for UI changes and note any API contract changes in `docs/api-reference.md`.

## Standards

- TypeScript strict mode stays enabled.
- Keep the platform compliance-first: suppression lists, opt-outs, and deliverability protections must remain intact.
- Prefer deterministic fallbacks around AI flows so the repo remains runnable in demo mode.
