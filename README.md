# 🔔 Notification Service (NTS) — Enterprise Production Ready

Hệ thống Notification Push Service giao tiếp **Server-to-Server**, hỗ trợ gửi thông báo qua **Email**, **Telegram**, **Discord** với kiến trúc Queue + Cache chịu tải cao.

---

## 🏗️ Kiến Trúc Hệ Thống

```
Client ──POST /api/v1/notifications──▶ Fastify API
                                          │
                                          ▼
                                    Redis (BullMQ Queue + Cache SystemConfig)
                                          │
                                          ▼
                              Workers (Email / Telegram / Discord)
                                          │
                                          ▼
                                    PostgreSQL (Prisma ORM)
```

### Thành phần chính:
| Thành phần | Công nghệ | Vai trò |
|------------|-----------|---------|
| **API Server** | Node.js + Fastify | Nhận request, xác thực, đẩy job vào queue |
| **Queue** | BullMQ + Redis | Xử lý bất đồng bộ, hỗ trợ delay (scheduledAt) |
| **Cache** | Redis | Lưu SystemConfig, tránh query DB mỗi lần gửi |
| **Workers** | BullMQ Worker | Gửi Email/Telegram/Discord |
| **Database** | PostgreSQL + Prisma | Lưu ApiKey, Config, Recipients, NotificationLog |
| **Dashboard** | HTML/JS thuần | Quản trị keys, config, gửi test, xem logs |

---

## 🚀 Hướng Dẫn Chạy Docker

### Bước 1: Clone & Cài đặt

```bash
git clone <repo-url> notification-service
cd notification-service
npm install
```

### Bước 2: Cấu hình môi trường

```bash
cp .env.example .env
# Sửa .env theo môi trường của bạn
```

### Bước 3: Khởi động Docker (Postgres + Redis)

```bash
docker-compose up -d postgres redis
```

### Bước 4: Setup Prisma

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### Bước 5: Seed dữ liệu ban đầu

```bash
npm run seed
```

### Bước 6: Chạy ứng dụng

```bash
# Development (hot-reload)
npm run dev

# Production
npm run build
npm start
```

### Bước 7: Chạy toàn bộ bằng Docker (tùy chọn)

```bash
docker-compose up --build
```

---

## 🔐 Bảo Mật

### API Security (x-api-key)
- Mọi request đến `POST /api/v1/notifications` phải kèm header:
  ```
  x-api-key: nts_<raw_key>
  ```
- Key được băm SHA-256 trước khi lưu vào DB.
- Key bị vô hiệu hóa (`isActive = false`) sẽ bị chặn với HTTP 401.

### Dashboard Security (Basic Auth)
- Dashboard và các route quản trị được bảo vệ bằng Basic Auth.
- Thông tin đăng nhập lấy từ `.env`:
  ```
  DASHBOARD_USER=admin
  DASHBOARD_PASS=your_password
  ```

---

## 📡 Sử Dụng API

### Gửi thông báo

```bash
curl -X POST http://localhost:3000/api/v1/notifications \
  -H "Content-Type: application/json" \
  -H "x-api-key: nts_your_raw_key" \
  -d '{
    "content": "Hello from NTS!",
    "channels": ["EMAIL", "TELEGRAM", "DISCORD"],
    "scheduledAt": "2026-08-21T10:00:00.000Z"
  }'
```

**Response:**
```json
{
  "traceId": "550e8400-e29b-41d4-a716-446655440000",
  "status": "queued",
  "channels": ["EMAIL", "TELEGRAM", "DISCORD"]
}
```

### Cập nhật cấu hình hệ thống

```bash
curl -X POST http://localhost:3000/api/v1/config \
  -u admin:your_password \
  -H "Content-Type: application/json" \
  -d '{
    "smtpHost": "smtp.gmail.com",
    "smtpUser": "your@gmail.com",
    "smtpPass": "app_password",
    "telegramBotToken": "123456:ABC-DEF",
    "discordBotToken": "discord_token"
  }'
```

### Xem logs

```bash
curl "http://localhost:3000/api/v1/logs?traceId=550e8400-e29b-41d4-a716-446655440000" \
  -u admin:your_password
```

---

## 🖥️ Sử Dụng Dashboard

Truy cập: `http://localhost:3000/dashboard`

| Tab | Chức năng |
|-----|-----------|
| **API Keys** | Generate key mới (hiện raw key 1 lần), Revoke/Activate key |
| **Settings** | Cấu hình SMTP, Telegram Bot, Discord Bot, danh bạ test |
| **Broadcaster** | Gửi tin test, chọn kênh, hẹn giờ (hiển thị countdown realtime) |
| **Logs** | Xem lịch sử gửi, tìm theo traceId, xem errorDetail chi tiết |

---

## 🧠 Kiến Trúc Queue & Cache

### Queue Cleanup
- Mọi job được thêm với `{ removeOnComplete: true, removeOnFail: true }`.
- Lịch sử được lưu vĩnh viễn ở PostgreSQL → không lo mất dữ liệu.

### Caching SystemConfig
- Worker **KHÔNG** query DB mỗi lần gửi.
- Config được nạp vào Redis với key `system:config`.
- Khi update config qua API → ghi đè cả DB lẫn Redis.

### Graceful Failure
- Worker kiểm tra config từ Redis trước khi gửi.
- Nếu thiếu config → `throw new Error("Missing SMTP/Telegram/Discord Configuration")`.
- BullMQ tự bắt lỗi → lưu nguyên văn vào `errorDetail` trong Postgres.

---

## 📁 Cấu Trúc Thư Mục

```
notification-service/
├── docker-compose.yml
├── .env.example
├── prisma/schema.prisma
├── src/
│   ├── index.ts
│   ├── config/       # env.ts, redis.ts
│   ├── db/           # prisma.ts
│   ├── security/     # apiKey.middleware.ts, dashboardAuth.ts
│   ├── cache/        # systemConfig.cache.ts
│   ├── queue/        # queue.producer.ts, queue.worker.ts
│   ├── workers/      # email.worker.ts, telegram.worker.ts, discord.worker.ts
│   ├── routes/       # notification, config, apikey, recipient, log, dashboard
│   ├── services/     # notification, apikey, log
│   ├── utils/        # hash.ts, traceId.ts, time.ts
│   └── public/       # Dashboard HTML/CSS/JS
└── scripts/          # seed.ts, generate-key.ts
```

---

## 🛠️ Scripts

| Script | Mô tả |
|--------|-------|
| `npm run dev` | Chạy development với tsx watch |
| `npm run build` | Build TypeScript sang JavaScript |
| `npm start` | Chạy production build |
| `npm run seed` | Seed dữ liệu ban đầu |
| `npm run generate-key` | CLI sinh API Key nhanh |

---

## 📄 License

MIT © 2026 Notification Service Team
