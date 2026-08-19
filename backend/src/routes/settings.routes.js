const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settings.controller');

router.get('/smtp', settingsController.getSmtpConfig);
router.post('/smtp', settingsController.saveSmtpConfig);
router.post('/smtp/test', settingsController.testSmtpConfig);

module.exports = router;
