# Learning Roadmap

This document describes the development phases and the engineering concepts
covered by each phase.

## Phase 0: Preparation and architecture

### Goals

- Inspect the development environment
- Define the initial architecture
- Document important technical decisions
- Establish the learning workflow

### Concepts

- Modular monolith
- Monorepo
- Architecture Decision Records
- Application boundaries
- External service boundaries
- Local development infrastructure

### Result

A documented project plan without application code or installed dependencies.

## Phase 1: NestJS fundamentals

### Goals

- Initialize the NestJS backend
- Create a health endpoint
- Implement an in-memory Contacts CRUD API
- Add DTO validation
- Add Swagger documentation
- Add unit tests

### Concepts

- HTTP and REST
- Controller
- Service
- Module
- Provider
- Dependency Injection
- DTO
- Validation Pipe
- Unit testing

### Result

A tested REST API that works without a database.

## Phase 2: MongoDB and Mongoose

### Goals

- Run MongoDB locally through Docker
- Connect NestJS to MongoDB
- Replace in-memory storage with MongoDB
- Add conversations and messages
- Add indexes and pagination
- Add integration tests

### Concepts

- NoSQL and document databases
- BSON and ObjectId
- Mongoose schema and model
- References and embedded documents
- Indexes and unique constraints
- Pagination
- MongoDB transactions

### Result

A backend that persists application data in MongoDB.

## Phase 3: WhatsApp integration

### Goals

- Run Evolution API and its infrastructure
- Connect a test WhatsApp account
- Receive and validate webhooks
- Store incoming messages
- Prevent duplicate processing
- Send manually approved messages

### Concepts

- Webhooks
- Provider interfaces
- Idempotency
- Retry handling
- External API timeouts
- Integration testing

### Result

Stable WhatsApp message ingestion and sending without AI.

## Phase 4: Ollama and local LLM

### Goals

- Install Ollama
- Select a model suitable for the available hardware
- Implement the Ollama HTTP integration
- Add system prompts and conversation history
- Generate and store suggested replies

### Concepts

- Large Language Models
- Tokens and context windows
- Inference
- Temperature
- Quantization
- Prompt injection
- Provider abstraction

### Result

A local model that generates reply suggestions.

## Phase 5: Controlled agent workflow

### Goals

- Implement the Agent Orchestrator
- Enforce contact allowlisting
- Add manual approval and rejection
- Add an optional automatic mode
- Add retries, execution logs and a global kill switch

### Concepts

- Deterministic workflows
- Agent orchestration
- Authorization
- Background jobs
- Race conditions
- Controlled automation

### Result

A controlled WhatsApp AI assistant with explicit permissions.

## Phase 6: React dashboard

### Goals

- Initialize the frontend
- Display contacts and conversations
- Review suggested replies
- Manage agent settings
- Display service status and errors

### Concepts

- React components
- Client-side routing
- Server state
- TanStack Query
- API clients
- Frontend error handling

### Result

A functional dashboard for operating the application.

## Phase 7: Quality and hardening

### Goals

- Improve test coverage
- Review module boundaries
- Improve error handling and logging
- Review indexes and query performance
- Perform a security review
- Complete the documentation

### Concepts

- Unit, integration and end-to-end testing
- Observability
- Performance optimization
- Security review
- Refactoring

### Result

A maintainable and documented application.

## Phase 8: Advanced AI capabilities

This phase is optional and begins only after the core application is stable.

### Possible topics

- Conversation summarization
- Embeddings
- Semantic search
- Retrieval-Augmented Generation
- Vector search
- Tool calling
- Prompt versioning
- Agent evaluation