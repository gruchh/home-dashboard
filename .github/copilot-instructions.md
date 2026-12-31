# Copilot instructions

## Project context

- The frontend is an Angular application in `frontend/`, built and served
  separately from the Spring Boot API in `backend/`.
- Production services are described in `infra/docker-compose.yml`.
- PostgreSQL in production is external (Neon). Tests use a disposable
  PostgreSQL container through Testcontainers.
- Home Assistant is an external service configured through environment
  variables. Never use production credentials or services for tests.

## Working agreements

- Inspect the relevant implementation, tests, configuration, and existing
  patterns before proposing or making changes.
- Keep changes limited to the requested behavior. If an important
  requirement is ambiguous, ask before making a risky assumption.
- State acceptance criteria and a short plan before a multi-file or
  behavior-changing implementation. Wait for approval when the user asks
  to review a plan first.
- Add or update focused tests when changing behavior. Report the exact
  commands run and their results; do not claim a test passed if it was
  skipped or blocked.
- Backend tests need a working Docker daemon. If Docker is unavailable,
  report the limitation instead of connecting tests to Neon or silently
  skipping them.
- Never copy secrets from local environment files into source, prompts,
  logs, or test fixtures. Use `infra/env.example` only as a placeholder
  reference.
- Do not commit, push, create or merge pull requests, change repository
  settings, or perform other external side effects unless the user
  explicitly asks.
- Treat agent output as a proposal. A human reviews code, CI results, and
  required approvals before merging.
