# 📬 Notification Flow Visualizer

Hệ thống trực quan hóa luồng thông báo & hàng đợi theo thời gian thực.

## 🚀 Tính năng

- **Tạo & gửi thông báo** qua email (SMTP) với 2 chế độ: Gửi ngay hoặc Gửi trễ (lên lịch)
- **Visualize luồng thông báo** theo thời gian thực với React Flow
- **Xem nội dung queue** trực quan: waiting, active, completed, failed, delayed
- **Đo & hiển thị độ trễ** từ lúc tạo thông báo đến khi email được gửi
- **Cảnh báo** khi thời gian chờ quá lâu hoặc gửi thất bại
- **Cấu hình SMTP** linh hoạt qua UI

## 🛠️ Công nghệ

| Thành phần | Công nghệ |
|---|---|
| Frontend | React + Vite + TailwindCSS + React Flow |
| Backend | Node.js + Express |
| Queue | BullMQ (Redis-based) |
| Database | SQLite (better-sqlite3) |
| Realtime | Socket.IO |
| Email | Nodemailer (SMTP) |

## 📁 Cấu trúc dự án

```
├── backend/     # Backend API server
├── frontend/    # Frontend React app
├── docs/        # Tài liệu
├── scripts/     # Script cài đặt
└── docker/      # Docker configuration
```

## 🚀 Cài đặt & Chạy

### Yêu cầu
- Node.js >= 18
- Redis server

### Cài đặt

```bash
# 1. Cài đặt tất cả dependencies
npm run install:all

# 2. Cấu hình backend
cd backend
cp .env.example .env
# Sửa file .env với cấu hình SMTP của bạn

# 3. Đảm bảo Redis đang chạy
redis-server
```

### Chạy

```bash
# Chạy cả backend và frontend
npm run dev

# Hoặc chạy riêng từng phần
npm run dev:backend   # Backend trên port 5000
npm run dev:frontend  # Frontend trên port 3000
```

### Truy cập

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Health check: http://localhost:5000/api/health

## 📚 Tài liệu

- [Hướng dẫn sử dụng](docs/USER_GUIDE.md)
- [API Reference](docs/API_REFERENCE.md)
- [Hướng dẫn cài đặt](docs/SETUP_GUIDE.md)

## 📄 License

MIT
