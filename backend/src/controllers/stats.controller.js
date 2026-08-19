const queueService = require('../services/queue.service');
const notificationService = require('../services/notification.service');

class StatsController {
  async getQueueStats(req, res) {
    try {
      const stats = await queueService.getQueueStats();
      res.json({ success: true, data: stats });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getJobs(req, res) {
    try {
      const { status, limit, offset } = req.query;
      const jobs = await queueService.getJobs({
        status: status || 'waiting',
        limit: parseInt(limit) || 50,
        offset: parseInt(offset) || 0,
      });
      res.json({ success: true, data: jobs });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getJobById(req, res) {
    try {
      const job = await queueService.getJobById(req.params.id);
      if (!job) {
        return res.status(404).json({ success: false, error: 'Không tìm thấy job' });
      }
      res.json({ success: true, data: job });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getNotificationStats(req, res) {
    try {
      const stats = await notificationService.getStats();
      res.json({ success: true, data: stats });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = new StatsController();
