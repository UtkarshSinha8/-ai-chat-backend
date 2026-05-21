# AI Chatbot Backend

A scalable backend system for AI-powered conversations. Users get isolated chat sessions with full conversation history and multi-turn context memory.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | NestJS, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Auth | JWT |
| AI | OpenRouter API |

---

## Features

JWT based authentication with secure user isolation. Each user only sees their own chats — no data leaks across accounts.

Persistent chat history stored in PostgreSQL. Every message is saved with its role and content so conversations survive across sessions.

Multi-turn conversation memory. The last N messages are sent as context on every request so the AI maintains coherent conversations.

RESTful API architecture with clean separation between controllers, services, and data layer.

---

## Getting Started

### Requirements

- Node.js 18+
- PostgreSQL
- OpenRouter API key — free tier available at openrouter.ai

### Setup

```bash
git clone https://github.com/UtkarshSinha8/your-repo-name.git
cd your-repo-name
npm install
cp .env.example .env
```

Open `.env` and fill in your values.

```bash
npx prisma migrate dev
npm run start:dev
```

---

## API Reference

### Auth

| Method | Route | Description |
|--------|-------|-------------|
| POST | /auth/signup | Register new user |
| POST | /auth/signin | Login |

### Chat

| Method | Route | Description |
|--------|-------|-------------|
| POST | /chat | Create or continue a chat |
| GET | /chat | Get all chats for current user |
| GET | /chat/:chatId | Get full chat history |

---

## Architecture

```
Client
  ↓
Controller
  ↓
Service
  ↓
OpenRouter API + PostgreSQL
```

---

## Environment Variables

See `.env.example` for required variables.
