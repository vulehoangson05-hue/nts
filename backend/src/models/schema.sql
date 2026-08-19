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

CREATE INDEX IF NOT EXISTS idx_notifications_status ON notifications(status);
CREATE INDEX IF NOT EXISTS idx_notifications_created ON notifications(created_at);

CREATE TABLE IF NOT EXISTS settings (
    key   TEXT PRIMARY KEY,
    value TEXT
);

INSERT OR IGNORE INTO settings (key, value) VALUES ('smtp_config', '{}');
