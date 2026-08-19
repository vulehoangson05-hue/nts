const SettingsModel = require("../models/settings.model");
const emailService = require("../services/email.service");

class SettingsController {
  async getSmtpConfig(req, res) {
    try {
      const config = await SettingsModel.getSmtpConfig(); // Thêm await
      const safeConfig = { ...config, pass: config.pass ? "********" : "" };
      res.json({ success: true, data: safeConfig });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async saveSmtpConfig(req, res) {
    try {
      const { host, port, secure, user, pass, from } = req.body;

      if (!host || !port || !user) {
        return res
          .status(400)
          .json({ success: false, error: "Thiếu thông tin cấu hình SMTP" });
      }

      const config = await SettingsModel.saveSmtpConfig({
        // Thêm await
        host,
        port: parseInt(port),
        secure: !!secure,
        user,
        pass,
        from: from || `no-reply@${host}`,
      });

      res.json({ success: true, data: { ...config, pass: "********" } });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async testSmtpConfig(req, res) {
    try {
      const { host, port, secure, user, pass } = req.body;

      if (!host || !port || !user || !pass) {
        return res
          .status(400)
          .json({ success: false, error: "Thiếu thông tin cấu hình SMTP" });
      }

      await emailService.testConnection({
        host,
        port: parseInt(port),
        secure: !!secure,
        user,
        pass,
      });

      res.json({ success: true, message: "Kết nối SMTP thành công!" });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: `Kết nối SMTP thất bại: ${error.message}`,
      });
    }
  }
}

module.exports = new SettingsController();
