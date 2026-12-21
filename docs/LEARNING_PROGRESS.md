# Learning Progress

This document tracks completed milestones, learned concepts, changed files,
validation steps and remaining limitations.

## Current status

- Current phase: Phase 1 - NestJS fundamentals
- Current milestone: 1.3 - Contacts module and list endpoint
- Project state: Running NestJS backend with tested health and contacts endpoints
- Last updated: 2026-12-21

## Development environment

- Operating system: Windows 11 Pro, 64-bit
- Processor: Intel Core i7-13650HX
- Memory: 32 GB RAM
- Graphics: NVIDIA GeForce RTX 4060 Laptop GPU with 8 GB VRAM
- Node.js: 24.18.0
- npm: 11.16.0
- Git: 2.52.0
- Docker: 29.6.2
- Docker Compose: 5.3.1
- Ollama: Not installed yet

## Completed milestones

### Milestone 0.1: Project preparation

#### Implemented

- Inspected the initial repository
- Confirmed that the repository contained no application code
- Initialized a Git repository with the `main` branch
- Inspected the local development environment
- Selected a modular monolith architecture
- Defined the high-level system architecture
- Documented the initial technology choices
- Defined the project learning roadmap

#### Learned

- The difference between a modular monolith and microservices
- The purpose of a monorepo
- The purpose of an Architecture Decision Record
- Why external systems should be isolated behind provider interfaces
- Why Evolution API infrastructure is separate from the application database
- Why automatic AI replies must be disabled by default

#### Files created

- `docs/PROJECT_OVERVIEW.md`
- `docs/ARCHITECTURE_DECISIONS.md`
- `docs/LEARNING_ROADMAP.md`
- `docs/LEARNING_PROGRESS.md`

#### Validation performed

- Confirmed that Node.js is installed
- Confirmed that Git is installed
- Confirmed that Docker Engine is running
- Confirmed that Docker Compose is available
- Confirmed the available system memory and GPU memory
- Verified the structure of the project documentation
- Verified the Mermaid architecture block

#### Tests

No automated tests were run because the application has not been initialized.

#### Current limitations

- MongoDB is not running
- Evolution API is not running
- Ollama is not installed
- The React frontend has not been initialized
- The backend currently exposes only a static health endpoint

### Milestone 1.1: Initialize the NestJS backend

#### Implemented

- Created the root npm workspace
- Generated a NestJS 12 backend in `apps/backend`
- Configured CommonJS and Jest
- Replaced the generated Oxlint setup with ESLint
- Configured Prettier
- Installed dependencies and created `package-lock.json`
- Started the development server and called the generated HTTP endpoint

#### Learned

- The roles of Node.js, TypeScript and NestJS
- The purpose of the NestJS bootstrap function
- How `AppModule`, controllers and services are connected
- How npm workspaces manage packages in a monorepo
- How NestJS uses Dependency Injection

#### Files created or changed

- `package.json`
- `package-lock.json`
- `.gitignore`
- `apps/backend/package.json`
- `apps/backend/eslint.config.mjs`
- `apps/backend/jest.config.ts`
- `apps/backend/nest-cli.json`
- `apps/backend/tsconfig.json`
- `apps/backend/tsconfig.build.json`
- `apps/backend/src/main.ts`
- `apps/backend/src/app.module.ts`

#### Validation performed

- ESLint passed
- Unit tests passed
- E2E tests passed
- Production build passed
- The development server started successfully
- The production dependency audit reported zero vulnerabilities

#### Current limitations

- Jest requires Node.js experimental VM modules support for NestJS 12 ESM packages
- Some development-only dependencies have moderate audit findings
- Install scripts for optional development dependencies remain unapproved

### Milestone 1.2: Health endpoint

#### Implemented

- Created `HealthModule`
- Created `HealthController`
- Added `GET /health`
- Added a unit test for `HealthController`
- Added an E2E test for the HTTP endpoint
- Removed the generated Hello World controller and service

#### Learned

- The purpose of a Controller
- The purpose of a Module
- How modules are composed through `imports`
- The difference between unit and E2E tests
- How an HTTP request reaches a NestJS controller
- Why a static health endpoint does not yet require a Service

#### Files created or changed

- `apps/backend/src/app.module.ts`
- `apps/backend/src/health/health.module.ts`
- `apps/backend/src/health/health.controller.ts`
- `apps/backend/src/health/health.controller.spec.ts`
- `apps/backend/test/app.e2e-spec.ts`

#### Validation performed

- `GET /health` returned `{ "status": "ok" }`
- ESLint passed
- Unit test passed: 1 test suite, 1 test
- E2E test passed: 1 test suite, 1 test
- Production build passed

#### Current limitations

- Health status is static
- No database connection is checked
- No dependency readiness checks exist

### Milestone 1.3: Contacts module and list endpoint

#### Implemented

- Created the `Contact` TypeScript interface
- Created an in-memory `ContactsService`
- Added one demo contact to the in-memory collection
- Created `ContactsController`
- Created `ContactsModule`
- Registered `ContactsModule` in `AppModule`
- Added `GET /contacts`
- Added unit tests for `ContactsService`
- Added a unit test for `ContactsController`
- Added an E2E test for `GET /contacts`
- Extended the formatting script to include test JSON files

#### Learned

- An interface is a compile-time contract for an object's shape
- A Controller receives HTTP requests and delegates work
- A Service owns business logic and data operations
- A Module registers controllers and providers
- NestJS connects a Controller and Service through Dependency Injection
- `AppModule` activates feature modules through `imports`
- Returning a copied array protects the Service's internal array reference
- Unit tests and E2E tests validate different system boundaries

#### Files created or changed

- `apps/backend/src/app.module.ts`
- `apps/backend/src/contacts/contact.interface.ts`
- `apps/backend/src/contacts/contacts.service.ts`
- `apps/backend/src/contacts/contacts.service.spec.ts`
- `apps/backend/src/contacts/contacts.controller.ts`
- `apps/backend/src/contacts/contacts.controller.spec.ts`
- `apps/backend/src/contacts/contacts.module.ts`
- `apps/backend/test/app.e2e-spec.ts`
- `apps/backend/package.json`

#### Validation performed

- `GET /contacts` returned the demo contact as JSON
- Prettier check passed
- ESLint passed
- Unit tests passed: 3 test suites, 4 tests
- E2E tests passed: 1 test suite, 2 tests
- Production build passed

#### Current limitations

- Contacts are stored only in application memory
- Data is reset whenever the backend restarts
- The collection contains a hard-coded demo contact
- Only the list operation is implemented
- Input DTOs and runtime validation are not implemented yet

## Next milestone

### Milestone 1.4: Create contacts with DTO validation

The next milestone will:

- Introduce a `CreateContactDto`
- Explain the difference between TypeScript types and runtime validation
- Configure NestJS `ValidationPipe`
- Add `POST /contacts`
- Create contacts in the in-memory collection
- Validate phone number, display name and allowlist input
- Add unit and E2E tests for contact creation

## Practical task

Before contact creation, explain in your own words:

1. Why does `ContactsController` call `ContactsService` instead of storing the
   contacts itself?
2. What does `ContactsModule` register?
3. Why does `ContactsModule` also need to be imported by `AppModule`?
