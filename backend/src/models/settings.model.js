const db = require("../config/database");

class SettingsModel {
  static async getSmtpConfig() {
    const stmt = db.prepare("SELECT value FROM settings WHERE key = ?");
    const row = await stmt.get("smtp_config");
    try {
      return JSON.parse(row?.value || "{}");
    } catch {
      return {};
    }
  }

  static async saveSmtpConfig(config) {
    const stmt = db.prepare(`
      INSERT INTO settings (key, value) VALUES ('smtp_config', ?)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value
    `);
    await stmt.run(JSON.stringify(config));
    return await this.getSmtpConfig();
  }
}

module.exports = SettingsModel;
