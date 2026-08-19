const express = require('express');
const router = express.Router();
const statsController = require('../controllers/stats.controller');

router.get('/queue/stats', statsController.getQueueStats);
router.get('/queue/jobs', statsController.getJobs);
router.get('/queue/jobs/:id', statsController.getJobById);
router.get('/notifications/stats', statsController.getNotificationStats);

module.exports = router;
