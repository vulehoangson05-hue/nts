# Notification Flow Frontend

Frontend for the Notification Flow Visualizer application.

## Requirements

- Node.js >= 18

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The app will run at `http://localhost:3000`.

## Features

- **Dashboard**: Real-time flow visualization using React Flow
- **Queue Management**: View and manage notification queue
- **History**: View notification history with filters
- **Settings**: Configure SMTP settings

## Pages

- `/` - Dashboard with flow visualization
- `/queue` - Queue management
- `/history` - Notification history
- `/settings` - SMTP configuration

## Tech Stack

- React 18
- Vite
- TailwindCSS
- React Flow
- Socket.IO Client
- Axios
