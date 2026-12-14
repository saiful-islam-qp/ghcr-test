# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **pnpm**.

```bash
pnpm install
pnpm run start:dev        # watch mode, listens on $PORT (default 3000)
pnpm run build            # nest build -> dist/ (output dir is wiped each build)
pnpm run lint             # eslint with --fix over src/ and test/
pnpm run format           # prettier write

pnpm run test             # unit tests (*.spec.ts under src/)
pnpm run test:e2e         # e2e tests (test/*.e2e-spec.ts, config test/jest-e2e.json)
pnpm run test:cov

# single test file / single test
pnpm run test -- src/todos/todos.service.spec.ts
pnpm run test -- -t 'should be defined'
```

## Architecture

NestJS 11 (Express platform) starter app. No database, validation, or config libraries are installed yet.

- `src/main.ts` bootstraps `AppModule`.
- `src/app.module.ts` is the root module and imports the feature modules: `TodosModule`, `ActionsModule`, `PlayModule`. Each lives in its own folder (`src/<feature>/`) with a module, controller (routed at `/<feature>`), and service. `TodosModule` has in-memory CRUD (dummy data in `TodosService`, resets on restart); `actions` and `play` are empty scaffolds. `AppController` serves `GET /health`.
- New feature modules must be registered in `AppModule.imports`. Generating with `nest g resource|module|controller|service <name>` does this automatically and creates spec files.
- Unit specs sit next to source files and build an isolated `Test.createTestingModule`; when a controller gains a service dependency, its spec must add that provider (or a mock) to `providers`.

## Conventions

- Prettier: single quotes, trailing commas. ESLint uses `typescript-eslint` `recommendedTypeChecked`; `no-explicit-any` is off, `no-floating-promises` and `no-unsafe-argument` are warnings.
- TypeScript compiles with `module: nodenext`, `strictNullChecks` on, `noImplicitAny` off.
