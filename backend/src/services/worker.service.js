const { Worker } = require('bullmq');
const redisConfig = require('../config/redis');
const emailService = require('./email.service');
const NotificationModel = require('../models/notification.model');
const { getIO } = require('../socket');

const worker = new Worker('notification-queue', async (job) => {
  const io = getIO();
  
  // Update status to processing
  await NotificationModel.updateStatus(job.data.notificationId, 'processing');
  io.emit('notification:processing', { notificationId: job.data.notificationId });

  const startedAt = Date.now();

  try {
    // Send actual email
    const result = await emailService.sendEmail({
      to: job.data.recipient,
      subject: job.data.title,
      html: job.data.content,
    });

    const latencyMs = Date.now() - startedAt;
    const now = new Date().toISOString();

    // Update DB
    await NotificationModel.updateStatus(job.data.notificationId, 'sent', {
      sent_at: now,
      delivered_at: now,
      latency_ms: latencyMs,
      attempts: job.attemptsMade + 1,
    });

    // Emit realtime
    io.emit('notification:sent', {
      notificationId: job.data.notificationId,
      latencyMs,
      sentAt: now,
    });

    return { success: true, latencyMs, messageId: result.messageId };
  } catch (error) {
    // Update DB
    await NotificationModel.updateStatus(job.data.notificationId, 'failed', {
      error_message: error.message,
      attempts: job.attemptsMade + 1,
    });

    io.emit('notification:failed', {
      notificationId: job.data.notificationId,
      error: error.message,
    });

    throw error; // BullMQ will retry
  }
}, { connection: redisConfig, concurrency: 5 });

worker.on('completed', (job) => {
  const io = getIO();
  io.emit('queue:job-completed', { jobId: job.id });
});

worker.on('failed', (job, err) => {
  const io = getIO();
  io.emit('queue:job-failed', { jobId: job.id, error: err.message });
});

worker.on('active', (job) => {
  const io = getIO();
  io.emit('queue:job-active', { jobId: job.id });
});

module.exports = worker;
