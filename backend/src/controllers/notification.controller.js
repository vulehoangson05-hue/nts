const notificationService = require('../services/notification.service');

class NotificationController {
  async create(req, res) {
    try {
      const notification = await notificationService.createNotification(req.body);
      res.status(201).json({ success: true, data: notification });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const { status, limit, offset } = req.query;
      const notifications = await notificationService.getAllNotifications({
        status,
        limit: parseInt(limit) || 100,
        offset: parseInt(offset) || 0,
      });
      res.json({ success: true, data: notifications });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const notification = await notificationService.getNotificationById(req.params.id);
      res.json({ success: true, data: notification });
    } catch (error) {
      res.status(404).json({ success: false, error: error.message });
    }
  }

  async cancel(req, res) {
    try {
      const notification = await notificationService.cancelNotification(req.params.id);
      res.json({ success: true, data: notification });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async retry(req, res) {
    try {
      const notification = await notificationService.retryNotification(req.params.id);
      res.json({ success: true, data: notification });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }
}

module.exports = new NotificationController();
