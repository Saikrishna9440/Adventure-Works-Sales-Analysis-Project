# Government Schemes Chatbot - React Frontend

A React (Vite + TS) UI that connects to your FastAPI backend providing:

- PDF upload to `/upload-pdf`
- Ask endpoint `/ask` with optional `news_param` and persistent `chat__id`
- Retrieved schemes panel
- Chat history list and clear action

## Prerequisites
- Node.js 18+
- Running FastAPI backend with the routes:
  - `POST /upload-pdf`
  - `POST /ask`
  - `GET /chat/{chat_id}`
  - `GET /chats`
  - `DELETE /chats/clear`

## Setup

1. Copy environment file:

```bash
cp .env.example .env
```

2. Edit `.env` to point to your backend (default `http://localhost:8000`).

3. Install and run:

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Notes
- CORS must allow the frontend origin.
- `chat_id` is stored in localStorage to continue conversations.
- `news_param` is an optional input above the chat box.
