# 🛠️ Hướng dẫn cài đặt & chạy test

## Yêu cầu hệ thống

- **Node.js** >= 18.x
- **npm** >= 9.x
- **Redis** >= 6.x
- **Git** (optional)

## Cài đặt

### Bước 1: Clone dự án

```bash
git clone <repository-url>
cd notification-flow-visualizer
```

### Bước 2: Cài đặt dependencies

```bash
# Cài đặt tất cả (root + backend + frontend)
npm run install:all

# Hoặc cài đặt riêng từng phần
cd backend && npm install
cd ../frontend && npm install
```

### Bước 3: Cấu hình môi trường

```bash
cd backend
cp .env.example .env
```

Sửa file `.env`:

```env
# Server
PORT=5000

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=no-reply@example.com
```

### Bước 4: Khởi động Redis

```bash
# Linux/Mac
redis-server

# Windows (nếu dùng Docker)
docker run -d -p 6379:6379 redis
```

### Bước 5: Chạy ứng dụng

```bash
# Chạy cả backend và frontend
npm run dev

# Hoặc chạy riêng
npm run dev:backend   # Terminal 1
npm run dev:frontend  # Terminal 2
```

## Kiểm tra

### Kiểm tra backend

```bash
# Health check
curl http://localhost:5000/api/health

# Tạo thông báo test
curl -X POST http://localhost:5000/api/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test",
    "content": "<p>Hello</p>",
    "recipient_email": "test@example.com",
    "send_type": "now"
  }'
```

### Kiểm tra frontend

Mở trình duyệt truy cập `http://localhost:3000`

## Cấu hình SMTP cho Gmail

1. Bật **2-Step Verification** cho tài khoản Google
2. Tạo **App Password**:
   - Vào Google Account → Security → App passwords
   - Chọn app: Mail, device: Other
   - Copy password (16 ký tự)
3. Sử dụng password này trong cấu hình SMTP

## Cấu hình SMTP cho Mailtrap (test)

1. Đăng ký tài khoản tại [mailtrap.io](https://mailtrap.io)
2. Tạo inbox mới
3. Lấy SMTP credentials từ tab "Integrations"
4. Sử dụng trong cấu hình

## Troubleshooting

### Redis connection error

```bash
# Kiểm tra Redis đang chạy
redis-cli ping  # Nên trả về "PONG"
```

### Port conflict

```bash
# Đổi port backend trong .env
PORT=5001

# Đổi port frontend trong vite.config.js
server: { port: 3001 }
```

### SQLite permission error

```bash
# Đảm bảo thư mục data có quyền ghi
mkdir -p backend/data
chmod 755 backend/data
```
