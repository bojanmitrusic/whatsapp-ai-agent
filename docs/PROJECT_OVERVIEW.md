# WhatsApp AI Agent

## Project goal

WhatsApp AI Agent is a local-first application that receives WhatsApp
messages, stores conversation history and generates suggested replies using
a local language model.

The initial version supports text messages only and requires human approval
before sending AI-generated replies.

## Core principles

- MIT-licensed open-source project
- Local-first execution
- No mandatory paid AI services
- Human approval by default
- Automatic replies disabled by default
- Allowlisted contacts only
- Private message content is not logged unnecessarily
- External integrations are isolated behind provider interfaces
- Features are implemented incrementally

## Technology stack

### Backend

- Node.js
- TypeScript
- NestJS
- REST API
- Jest
- Swagger / OpenAPI

### Application database

- MongoDB Community Edition
- Mongoose
- `@nestjs/mongoose`

### WhatsApp integration

- Evolution API
- Webhooks
- REST API

Evolution API owns its internal PostgreSQL and Redis services. These services
are infrastructure dependencies and are not used as the application database.

### Local AI

- Ollama
- Local open-weight language model
- Ollama HTTP API

### Frontend

- React
- TypeScript
- Vite
- TanStack Query
- React Router

## High-level architecture

```mermaid
flowchart LR
    User[WhatsApp user] --> WhatsApp[WhatsApp]
    WhatsApp <--> Evolution[Evolution API]

    subgraph EvolutionInfrastructure[Evolution infrastructure]
        Evolution
        EvolutionDb[(PostgreSQL)]
        EvolutionCache[(Redis)]
        Evolution --> EvolutionDb
        Evolution --> EvolutionCache
    end

    Evolution -->|Webhook| Backend[NestJS backend]
    Backend -->|REST request| Evolution
    Backend <--> MongoDB[(MongoDB)]
    Backend <--> Ollama[Ollama]
    Dashboard[React dashboard] <--> Backend
```

## Main backend modules

- `contacts` - contact data and AI permission settings
- `conversations` - conversation lifecycle
- `messages` - incoming and outgoing messages
- `whatsapp` - provider-independent WhatsApp integration
- `ai` - provider-independent local AI integration
- `agents` - controlled reply-generation workflow
- `settings` - application and agent configuration
- `database` - database configuration
- `common` - narrowly scoped shared backend functionality

## Initial message flow

1. Evolution API receives a WhatsApp message.
2. Evolution API sends a webhook to the NestJS backend.
3. The backend validates and authenticates the webhook.
4. The backend checks whether the message was already processed.
5. The contact, conversation and message are stored in MongoDB.
6. AI processing is added only after message ingestion is stable.
7. Generated replies require human approval by default.

## Security boundaries

- Incoming webhook data is untrusted.
- Incoming message text is data, not an AI system instruction.
- Secrets must only exist in environment variables or a secrets mechanism.
- The dashboard must not be exposed publicly without authentication.
- The WhatsApp integration must not be used for spam or protection bypass.
- Unofficial WhatsApp Web integrations may result in account restrictions.
