# 📚 API Reference

## Base URL

```
http://localhost:5000/api
```

## Authentication

Hiện tại API không yêu cầu authentication.

---

## Notifications

### Tạo thông báo mới

```
POST /notifications
```

**Request Body:**
```json
{
  "title": "Chào mừng",
  "content": "<p>Nội dung email</p>",
  "recipient_email": "user@example.com",
  "send_type": "now",  // "now" | "scheduled"
  "scheduled_at": "2026-08-20T10:00:00"  // required nếu send_type = "scheduled"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Chào mừng",
    "status": "queued",
    "...": "..."
  }
}
```

### Lấy danh sách thông báo

```
GET /notifications?status=sent&limit=100&offset=0
```

**Query Parameters:**
- `status`: Lọc theo trạng thái (optional)
- `limit`: Số lượng tối đa (default: 100)
- `offset`: Vị trí bắt đầu (default: 0)

### Lấy chi tiết thông báo

```
GET /notifications/:id
```

### Hủy thông báo

```
DELETE /notifications/:id
```

### Thử lại thông báo thất bại

```
POST /notifications/:id/retry
```

---

## Queue Stats

### Lấy thống kê queue

```
GET /queue/stats
```

**Response:**
```json
{
  "success": true,
  "data": {
    "waiting": 5,
    "active": 2,
    "completed": 120,
    "failed": 4,
    "delayed": 3
  }
}
```

### Lấy danh sách jobs

```
GET /queue/jobs?status=waiting&limit=50&offset=0
```

### Lấy chi tiết job

```
GET /queue/jobs/:id
```

### Lấy thống kê thông báo

```
GET /notifications/stats
```

---

## Settings

### Lấy cấu hình SMTP

```
GET /settings/smtp
```

### Lưu cấu hình SMTP

```
POST /settings/smtp
```

**Request Body:**
```json
{
  "host": "smtp.gmail.com",
  "port": 587,
  "secure": false,
  "user": "your-email@gmail.com",
  "pass": "your-app-password",
  "from": "no-reply@example.com"
}
```

### Kiểm tra kết nối SMTP

```
POST /settings/smtp/test
```

---

## Socket.IO Events

### Server → Client

| Event | Payload | Mô tả |
|---|---|---|
| `notification:created` | `{ notification }` | Thông báo mới được tạo |
| `notification:queued` | `{ notification, queuePosition }` | Thông báo vào queue |
| `notification:processing` | `{ notificationId }` | Đang xử lý gửi |
| `notification:sent` | `{ notificationId, latencyMs, sentAt }` | Gửi thành công |
| `notification:failed` | `{ notificationId, error }` | Gửi thất bại |
| `notification:cancelled` | `{ notificationId }` | Thông báo bị hủy |
| `queue:job-added` | `{ job }` | Job mới vào queue |
| `queue:job-active` | `{ jobId }` | Job đang xử lý |
| `queue:job-completed` | `{ jobId }` | Job hoàn thành |
| `queue:job-failed` | `{ jobId, error }` | Job thất bại |

### Client → Server

| Event | Payload | Mô tả |
|---|---|---|
| `connect` | - | Kết nối thành công |
| `disconnect` | - | Ngắt kết nối |
