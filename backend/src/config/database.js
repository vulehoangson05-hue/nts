const sqlite3 = require("sqlite3").verbose();
const config = require("./index"); // Lấy dbPath từ config

// Sử dụng đường dẫn được thiết lập trong biến môi trường / config
const dbPath = config.dbPath;

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Lỗi kết nối SQLite:", err.message);
  } else {
    console.log("Đã kết nối thành công tới SQLite database.");
    initTables();
  }
});

function initTables() {
  db.serialize(() => {
    // Bảng cấu hình hệ thống
    db.run(`
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT
      )
    `);

    // Khởi tạo smtp_config mặc định
    db.run(
      `INSERT OR IGNORE INTO settings (key, value) VALUES ('smtp_config', '{}')`,
    );

    // Bảng thông báo (Cập nhật đúng theo schema.sql)
    db.run(`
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
      )
    `);

    // Tạo Index để tối ưu truy vấn
    db.run(
      `CREATE INDEX IF NOT EXISTS idx_notifications_status ON notifications(status)`,
    );
    db.run(
      `CREATE INDEX IF NOT EXISTS idx_notifications_created ON notifications(created_at)`,
    );
  });
}

module.exports = {
  prepare: (sql) => ({
    all: (...params) =>
      new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => (err ? reject(err) : resolve(rows)));
      }),
    get: (...params) =>
      new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => (err ? reject(err) : resolve(row)));
      }),
    run: (...params) =>
      new Promise((resolve, reject) => {
        db.run(sql, params, function (err) {
          if (err) return reject(err);
          resolve({ lastInsertRowid: this.lastID, changes: this.changes });
        });
      }),
  }),
  exec: (sql) =>
    new Promise((resolve, reject) => {
      db.exec(sql, (err) => (err ? reject(err) : resolve()));
    }),
};
