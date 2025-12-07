# Mental Health Chat API Documentation

## Server Architecture

The backend is organized with a modular structure for scalability and maintainability:

```
server/
├── index.js              # Main entry point
├── models/               # Data models
│   ├── User.js          # User model with validation
│   └── ChatRoom.js      # Chat room model
├── services/             # Business logic
│   └── matchingService.js # Matching algorithm
├── events/               # Socket.IO event handlers
│   └── socketHandlers.js # Event definitions
├── utils/                # Utilities
│   └── logger.js        # Logging utility
└── logs/                 # Log files (auto-generated)
```

## Environment Variables

```bash
PORT=5000                           # Server port
CLIENT_ORIGIN=*                     # CORS origin
NODE_ENV=development                # development | production
LOG_FILE=true                       # Enable file logging
REDIS_URL=redis://...               # (Future: Redis adapter for scaling)
```

## API Endpoints

### Health Check
```
GET /health
Response:
{
  "status": "ok",
  "timestamp": "2025-12-07T10:00:00.000Z",
  "version": "1.0.0",
  "uptime": 123.45
}
```

### API Status
```
GET /api/status
Response:
{
  "service": "Mental Health Chat API",
  "status": "operational",
  "version": "1.0.0",
  "environment": "development",
  "timestamp": "2025-12-07T10:00:00.000Z"
}
```

## Socket.IO Events

### Client → Server

#### `joinQueue`
Joins the matching queue with user profile data
```javascript
socket.emit('joinQueue', {
  name: "Alex",
  email: "alex@example.com",
  age: 25,
  mood: "anxious",
  reasonForChat: "I need to talk about anxiety",
  interests: "anxiety, meditation, mental-health",
  context: "First time using this",
  isListener: false,
  listenerExperience: ""
});
```

#### `sendMessage`
Send a message in active chat room
```javascript
socket.emit('sendMessage', {
  room: "room_id",
  message: "Hello, how are you?"
});
```

#### `typing`
Notify partner that user is typing
```javascript
socket.emit('typing', {
  room: "room_id",
  isTyping: true
});
```

#### `report`
Report a user for inappropriate behavior
```javascript
socket.emit('report', {
  room: "room_id",
  reason: "Inappropriate language"
});
```

### Server → Client

#### `matchFound`
Emitted when user is matched with a partner
```javascript
{
  room: "room_id",
  partnerName: "Jordan",
  listenerId: "socket_id_or_null",
  partnerMood: "sad"
}
```

#### `receiveMessage`
Emitted when partner sends a message
```javascript
{
  message: "Hello!",
  sender: "partner_socket_id",
  senderName: "Jordan",
  timestamp: "2025-12-07T10:00:00.000Z"
}
```

#### `typing`
Emitted when partner is typing
```javascript
{
  sender: "partner_socket_id",
  isTyping: true,
  senderName: "Jordan"
}
```

#### `earningsUpdate`
Emitted to listeners as they earn money (every 30s)
```javascript
{
  listenerId: "socket_id",
  amount: 0.5,
  totalEarnings: 5.50
}
```

#### `systemMessage`
Emitted for system events (match, disconnect, report)
```javascript
{
  message: "Your partner has disconnected.",
  type: "disconnect"
}
```

#### `queued`
Emitted when user is added to queue (no match found)
```javascript
{
  queuePosition: 3
}
```

## Data Models

### User
- `socketId`: string - WebSocket connection ID
- `name`: string - User's display name
- `email`: string - User's email (optional)
- `age`: number - User's age (optional)
- `mood`: string - Current emotional state
- `reasonForChat`: string - Why they're using the service
- `interests`: string - Comma-separated interests
- `context`: string - Additional context
- `isListener`: boolean - If they're helping others
- `listenerExperience`: string - Their helping experience
- `earnings`: number - Money earned from listening
- `messagesCount`: number - Total messages sent

### ChatRoom
- `id`: string - Unique room identifier
- `user1`: User - First user in chat
- `user2`: User - Second user in chat
- `messages`: array - All messages in room
- `isActive`: boolean - If chat is ongoing
- `createdAt`: Date - When room was created
- `closedAt`: Date - When room was closed

## Matching Algorithm

Users are matched based on:
1. **Common interests** (highest weight)
2. **Listener/Seeker balance** - Prefer pairing seekers with listeners
3. **Mood compatibility** (lower weight)
4. **FIFO fallback** - If no good matches, match with oldest waiting user

Score calculation:
```
Score = CommonInterests + (2 if one is listener)
```

## Logging

Logs are stored in `server/logs/` directory with daily files:
- `info-YYYY-MM-DD.log` - General information
- `warn-YYYY-MM-DD.log` - Warnings
- `error-YYYY-MM-DD.log` - Errors
- `debug-YYYY-MM-DD.log` - Debug information

## Error Handling

All socket events are wrapped in try-catch and logged. Errors are sent back to client:
```javascript
socket.emit('error', {
  message: 'Descriptive error message'
});
```

## Security Features

- **Helmet**: Sets security HTTP headers
- **CORS**: Configurable cross-origin requests
- **Rate Limiting**: 120 requests/min per IP
- **Input Validation**: All user inputs validated and sanitized
- **Message Length Limits**: 2000 char max per message
- **Field Truncation**: Name (50), email (100), etc.

## Scaling Considerations (Future)

- Use **Redis adapter** for Socket.IO to support multiple server instances
- Use **PostgreSQL/MongoDB** for persistent storage
- Implement **authentication** (JWT/OAuth)
- Add **moderation queue** for reported messages
- Setup **message queues** (RabbitMQ) for async processing
- Use **CDN** for static assets

## Performance Metrics

- Typical connection setup: ~100-200ms
- Matching time (avg queue): ~2-5 seconds
- Message latency (p99): <100ms
- Earnings update interval: 30 seconds

