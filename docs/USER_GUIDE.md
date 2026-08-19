# 📖 Hướng dẫn sử dụng Notification Flow Visualizer

## 1. Bắt đầu

### 1.1 Khởi động hệ thống

1. Đảm bảo Redis đang chạy
2. Khởi động backend: `npm run dev:backend`
3. Khởi động frontend: `npm run dev:frontend`
4. Mở trình duyệt truy cập: `http://localhost:3000`

### 1.2 Cấu hình SMTP

Trước khi gửi email, bạn cần cấu hình SMTP:

1. Vào trang **Cấu hình** (⚙️) từ sidebar
2. Nhập thông tin SMTP server
3. Nhấn **Kiểm tra kết nối** để xác nhận
4. Nhấn **Lưu cấu hình**

## 2. Tạo thông báo

### 2.1 Gửi ngay

1. Trên Dashboard, nhấn nút **✉️ Tạo thông báo mới**
2. Nhập tiêu đề, nội dung, email người nhận
3. Chọn **Gửi ngay**
4. Nhấn **📤 Gửi ngay**

### 2.2 Gửi trễ (lên lịch)

1. Trên Dashboard, nhấn nút **✉️ Tạo thông báo mới**
2. Nhập thông tin thông báo
3. Chọn **Gửi trễ (lên lịch)**
4. Chọn ngày giờ gửi
5. Nhấn **📅 Lên lịch gửi**

## 3. Theo dõi luồng thông báo

### 3.1 Dashboard

Dashboard hiển thị luồng thông báo theo thời gian thực:

- **📝 Tạo Thông Báo**: Điểm bắt đầu
- **📥 Queue**: Hàng đợi chờ xử lý
- **⚙️ Worker**: Đang xử lý
- **📧 Email**: Điểm đích

Mỗi thông báo được hiển thị với màu sắc theo trạng thái:
- 🟡 Vàng: Chờ xử lý
- 🔵 Xanh dương: Trong queue
- 🟣 Tím: Đang gửi
- 🟢 Xanh lá: Gửi thành công
- 🔴 Đỏ: Gửi thất bại
- 🟠 Cam: Đang chờ đến giờ gửi

### 3.2 Queue Management

Trang **Queue** hiển thị:
- Thống kê: waiting, active, delayed, completed, failed
- Danh sách jobs với chi tiết
- Lọc theo trạng thái

### 3.3 Lịch sử

Trang **Lịch sử** hiển thị:
- Toàn bộ thông báo đã tạo
- Lọc theo trạng thái
- Thử lại thông báo thất bại
- Hủy thông báo đang chờ

## 4. Xử lý sự cố

### 4.1 Email không gửi được

1. Kiểm tra cấu hình SMTP trong trang Cấu hình
2. Nhấn **Kiểm tra kết nối**
3. Kiểm tra log backend

### 4.2 Redis không kết nối

1. Đảm bảo Redis đang chạy: `redis-server`
2. Kiểm tra cấu hình trong `.env`

### 4.3 Thông báo bị fail

1. Xem chi tiết lỗi trong trang Lịch sử
2. Nhấn **🔄 Thử lại** để gửi lại
