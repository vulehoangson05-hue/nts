const Database = require('better-sqlite3');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'backend', 'data', 'notifications.db');
const db = new Database(dbPath);

// Create table if not exists
db.exec(`
  CREATE TABLE IF NOT EXISTS notifications (
    id              TEXT PRIMARY KEY,
    title           TEXT NOT NULL,
    content         TEXT NOT NULL,
    recipient_email TEXT NOT NULL,
    send_type       TEXT NOT NULL DEFAULT 'now',
    scheduled_at    TEXT,
    status          TEXT NOT NULL DEFAULT 'pending',
    queue_job_id    TEXT,
    created_at      TEXT NOT NULL DEFAULT (datetime('now')),
    sent_at         TEXT,
    delivered_at    TEXT,
    latency_ms      INTEGER,
    error_message   TEXT,
    attempts        INTEGER DEFAULT 0,
    metadata        TEXT
  );
`);

const demoData = [
  {
    title: 'Chào mừng bạn đến với hệ thống',
    content: '<h1>Xin chào!</h1><p>Chào mừng bạn đến với Notification Flow Visualizer.</p>',
    recipient_email: 'user1@example.com',
    send_type: 'now',
    status: 'sent',
    latency_ms: 1250,
    sent_at: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    title: 'Khuyến mãi tháng 8',
    content: '<h1>Ưu đãi đặc biệt!</h1><p>Giảm giá 50% cho tất cả sản phẩm.</p>',
    recipient_email: 'user2@example.com',
    send_type: 'now',
    status: 'sent',
    latency_ms: 890,
    sent_at: new Date(Date.now() - 1800000).toISOString(),
  },
  {
    title: 'Báo cáo hàng tuần',
    content: '<h1>Báo cáo</h1><p>Đây là báo cáo hàng tuần của bạn.</p>',
    recipient_email: 'user3@example.com',
    send_type: 'scheduled',
    scheduled_at: new Date(Date.now() + 3600000).toISOString(),
    status: 'delayed',
  },
  {
    title: 'Cảnh báo bảo mật',
    content: '<h1>Cảnh báo!</h1><p>Phát hiện đăng nhập bất thường.</p>',
    recipient_email: 'user4@example.com',
    send_type: 'now',
    status: 'failed',
    error_message: 'SMTP connection timeout',
    attempts: 3,
  },
  {
    title: 'Thông báo cập nhật',
    content: '<h1>Cập nhật mới</h1><p>Hệ thống đã được cập nhật lên phiên bản mới.</p>',
    recipient_email: 'user5@example.com',
    send_type: 'now',
    status: 'queued',
  },
  {
    title: 'Nhắc nhở thanh toán',
    content: '<h1>Nhắc nhở</h1><p>Hóa đơn của bạn sắp đến hạn thanh toán.</p>',
    recipient_email: 'user6@example.com',
    send_type: 'scheduled',
    scheduled_at: new Date(Date.now() + 7200000).toISOString(),
    status: 'delayed',
  },
  {
    title: 'Xác nhận đơn hàng',
    content: '<h1>Đơn hàng đã xác nhận</h1><p>Đơn hàng #12345 đã được xác nhận.</p>',
    recipient_email: 'user7@example.com',
    send_type: 'now',
    status: 'sent',
    latency_ms: 2100,
    sent_at: new Date(Date.now() - 900000).toISOString(),
  },
  {
    title: 'Thông báo bảo trì',
    content: '<h1>Bảo trì hệ thống</h1><p>Hệ thống sẽ bảo trì vào cuối tuần.</p>',
    recipient_email: 'user8@example.com',
    send_type: 'now',
    status: 'processing',
  },
];

const insertStmt = db.prepare(`
  INSERT OR REPLACE INTO notifications 
  (id, title, content, recipient_email, send_type, scheduled_at, status, sent_at, latency_ms, error_message, attempts)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

console.log('🌱 Seeding demo data...');

const insertAll = db.transaction((items) => {
  for (const item of items) {
    const id = uuidv4();
    insertStmt.run(
      id,
      item.title,
      item.content,
      item.recipient_email,
      item.send_type,
      item.scheduled_at || null,
      item.status,
      item.sent_at || null,
      item.latency_ms || null,
      item.error_message || null,
      item.attempts || 0
    );
    console.log(`  ✅ ${item.title} (${item.status})`);
  }
});

insertAll(demoData);

console.log('');
console.log('✅ Demo data seeded successfully!');
console.log(`   Total: ${demoData.length} notifications`);

db.close();
