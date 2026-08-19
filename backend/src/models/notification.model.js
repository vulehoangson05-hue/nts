const db = require("../config/database");
const { v4: uuidv4 } = require("uuid");

class NotificationModel {
  static async create({
    title,
    content,
    recipient_email,
    send_type,
    scheduled_at,
  }) {
    const id = uuidv4();
    const status = send_type === "scheduled" ? "pending" : "pending";

    const stmt = db.prepare(`
      INSERT INTO notifications (id, title, content, recipient_email, send_type, scheduled_at, status)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    await stmt.run(
      id,
      title,
      content,
      recipient_email,
      send_type,
      scheduled_at,
      status,
    );
    return await this.findById(id);
  }

  static async findById(id) {
    const stmt = db.prepare("SELECT * FROM notifications WHERE id = ?");
    return await stmt.get(id);
  }

  static async findAll({ status, limit = 100, offset = 0 } = {}) {
    let query = "SELECT * FROM notifications";
    const params = [];

    if (status) {
      query += " WHERE status = ?";
      params.push(status);
    }

    query += " ORDER BY created_at DESC LIMIT ? OFFSET ?";
    params.push(limit, offset);

    const stmt = db.prepare(query);
    return await stmt.all(...params);
  }

  static async updateStatus(id, status, extra = {}) {
    const fields = ["status = ?"];
    const params = [status];

    if (extra.sent_at) {
      fields.push("sent_at = ?");
      params.push(extra.sent_at);
    }
    if (extra.delivered_at) {
      fields.push("delivered_at = ?");
      params.push(extra.delivered_at);
    }
    if (extra.latency_ms !== undefined) {
      fields.push("latency_ms = ?");
      params.push(extra.latency_ms);
    }
    if (extra.error_message) {
      fields.push("error_message = ?");
      params.push(extra.error_message);
    }
    if (extra.attempts !== undefined) {
      fields.push("attempts = ?");
      params.push(extra.attempts);
    }
    if (extra.queue_job_id) {
      fields.push("queue_job_id = ?");
      params.push(extra.queue_job_id);
    }

    params.push(id);
    const stmt = db.prepare(
      `UPDATE notifications SET ${fields.join(", ")} WHERE id = ?`,
    );
    await stmt.run(...params);

    return await this.findById(id);
  }

  static async delete(id) {
    const stmt = db.prepare("DELETE FROM notifications WHERE id = ?");
    return await stmt.run(id);
  }

  static async incrementAttempts(id) {
    const stmt = db.prepare(
      "UPDATE notifications SET attempts = attempts + 1 WHERE id = ?",
    );
    await stmt.run(id);
    return await this.findById(id);
  }

  static async getStats() {
    const stmt = db.prepare(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status = 'queued' THEN 1 ELSE 0 END) as queued,
        SUM(CASE WHEN status = 'processing' THEN 1 ELSE 0 END) as processing,
        SUM(CASE WHEN status = 'sent' THEN 1 ELSE 0 END) as sent,
        SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) as failed,
        SUM(CASE WHEN status = 'delayed' THEN 1 ELSE 0 END) as delayed,
        AVG(latency_ms) as avg_latency_ms
      FROM notifications
    `);
    return await stmt.get();
  }
}

module.exports = NotificationModel;
