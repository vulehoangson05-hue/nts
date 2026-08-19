# Notification Flow Backend

Backend server for the Notification Flow Visualizer application.

## Requirements

- Node.js >= 18
- Redis server running locally or remotely

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy `.env.example` to `.env` and configure:
```bash
cp .env.example .env
```

3. Make sure Redis is running:
```bash
redis-server
```

4. Start the server:
```bash
npm run dev
```

## API Endpoints

### Notifications
- `POST /api/notifications` - Create a notification
- `GET /api/notifications` - List notifications
- `GET /api/notifications/:id` - Get notification detail
- `DELETE /api/notifications/:id` - Cancel a notification
- `POST /api/notifications/:id/retry` - Retry a failed notification

### Queue Stats
- `GET /api/queue/stats` - Get queue statistics
- `GET /api/queue/jobs` - List queue jobs
- `GET /api/queue/jobs/:id` - Get job detail

### Settings
- `GET /api/settings/smtp` - Get SMTP config
- `POST /api/settings/smtp` - Save SMTP config
- `POST /api/settings/smtp/test` - Test SMTP connection

## Socket.IO Events

Server emits these events in realtime:
- `notification:created`
- `notification:queued`
- `notification:processing`
- `notification:sent`
- `notification:failed`
- `notification:cancelled`
- `queue:stats`
- `queue:job-added`
- `queue:job-completed`
- `queue:job-failed`
- `queue:job-active`
