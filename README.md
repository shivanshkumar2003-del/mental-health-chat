# Mental Health Chat (minimal example)

This is a minimal demo of a paired anonymous chat for mental health conversations using Socket.IO.

Folders:
- `server` - simple Express + Socket.IO backend (port 5000)
- `client` - React app (created with react-scripts)

Quick start (macOS / zsh):

1. Install dependencies for server and client:

```bash
cd /Users/apple/mental-health-chat/server
npm install

cd ../client
npm install
```

2. Start the server:

```bash
cd /Users/apple/mental-health-chat/server
npm start
```

3. Start the client (in a separate terminal):

```bash
cd /Users/apple/mental-health-chat/client
npm start
```

Then open the browser at the address printed by `npm start` for the client (usually `http://localhost:3000`).

Notes:
- This is a demo; do not use as-is for production. There is no persistence, authentication, moderation, or security hardening.
- Running both server and client requires Node.js (v16+) and npm.

Production notes and containers
- To build and run with Docker Compose (recommended for a quick production-like environment):

```bash
cd /Users/apple/mental-health-chat
docker compose build
docker compose up -d
```

The client will be available at `http://localhost:3000` (nginx) and the backend at `http://localhost:5000` (socket.io proxied by nginx).

Security & scaling recommendations (not fully implemented here):
- Run behind a TLS-terminating reverse proxy (e.g., Cloud Load Balancer, Traefik, or nginx with certs).
- Use a Socket.IO Redis adapter for horizontal scaling and shared matchmaking state (set `REDIS_URL`).
- Add authentication, rate limiting per user, content moderation, and audit logging.
- Persist earnings and user/session metadata in a database rather than in-memory.

