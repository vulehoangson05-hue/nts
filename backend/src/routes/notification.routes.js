const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notification.controller');

router.post('/', notificationController.create);
router.get('/', notificationController.getAll);
router.get('/:id', notificationController.getById);
router.delete('/:id', notificationController.cancel);
router.post('/:id/retry', notificationController.retry);

module.exports = router;
