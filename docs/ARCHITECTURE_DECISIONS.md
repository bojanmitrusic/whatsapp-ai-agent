# Architecture Decisions

This document records important architectural decisions for the project.

Each decision contains its context, selected solution and consequences.

## ADR-001: Use a modular monolith

### Status

Accepted

### Context

The application contains several business areas such as contacts, messages,
conversations, WhatsApp integration and AI reply generation.

Using microservices would introduce network communication, distributed
transactions, deployment complexity and additional infrastructure before
those capabilities are needed.

### Decision

The backend will be implemented as a NestJS modular monolith.

Each business area will have its own NestJS module with a clear responsibility.
Modules will communicate through exported services and interfaces.

### Consequences

- The application is easier to develop, test and run locally.
- Module boundaries must still be respected.
- Individual modules may be extracted later if there is a demonstrated need.

## ADR-002: Use MongoDB as the application database

### Status

Accepted

### Context

Contacts, conversations, messages and agent configuration are naturally
represented as documents. Message history can grow independently from a
conversation.

### Decision

The application will use MongoDB Community Edition through Mongoose and
`@nestjs/mongoose`.

Messages will be stored in a separate collection instead of an unbounded
array inside a conversation document.

### Consequences

- The application uses document-oriented data modelling.
- Relationships may use ObjectId references where appropriate.
- Indexes and pagination must be designed explicitly.
- Evolution API's PostgreSQL database remains separate.

## ADR-003: Isolate external providers

### Status

Accepted

### Context

Evolution API and Ollama are external systems whose APIs, availability or
implementation may change.

Business logic should not depend directly on a specific external provider.

### Decision

WhatsApp and AI integrations will be accessed through provider interfaces.

Initial implementations will use Evolution API and Ollama.

### Consequences

- Business services can be tested with fake providers.
- Providers can be replaced with limited changes.
- Interfaces will be introduced only when their first implementation is built.

## ADR-004: Require human approval by default

### Status

Accepted

### Context

AI-generated replies may be incorrect, inappropriate or based on incomplete
context.

### Decision

Generated replies will initially be stored as suggestions and will require
human approval before they are sent.

Automatic replies will be disabled by default and restricted to explicitly
allowed contacts if enabled later.

### Consequences

- Initial automation is safer.
- The system needs a suggested-reply review workflow.
- Sending and generating a reply are separate operations.

## ADR-005: Use an incremental monorepo

### Status

Accepted

### Context

The project will eventually contain a backend, frontend and possibly shared
TypeScript code.

Creating every package and abstraction immediately would add unnecessary
complexity.

### Decision

The repository will use npm workspaces.

Only the backend will be initialized in Phase 1. The frontend and shared
package will be added when they are needed.

### Consequences

- Dependencies and scripts can be managed from the repository root.
- The initial setup stays small.
- Empty packages and speculative abstractions are avoided.