const { Queue } = require('bullmq');
const redisConfig = require('../config/redis');

const notificationQueue = new Queue('notification-queue', {
  connection: redisConfig,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 5000 },
    removeOnComplete: false,
    removeOnFail: false,
  },
});

async function addImmediateJob(notification) {
  return notificationQueue.add('send-email', {
    notificationId: notification.id,
    recipient: notification.recipient_email,
    title: notification.title,
    content: notification.content,
  }, {
    jobId: `notif-${notification.id}`,
  });
}

async function addScheduledJob(notification, scheduledAt) {
  const delayMs = new Date(scheduledAt).getTime() - Date.now();
  if (delayMs < 0) throw new Error('Thời gian lên lịch phải ở tương lai');
  
  return notificationQueue.add('send-email', {
    notificationId: notification.id,
    recipient: notification.recipient_email,
    title: notification.title,
    content: notification.content,
  }, {
    jobId: `notif-${notification.id}`,
    delay: delayMs,
  });
}

async function getQueueStats() {
  const [waiting, active, completed, failed, delayed] = await Promise.all([
    notificationQueue.getWaitingCount(),
    notificationQueue.getActiveCount(),
    notificationQueue.getCompletedCount(),
    notificationQueue.getFailedCount(),
    notificationQueue.getDelayedCount(),
  ]);
  
  return { waiting, active, completed, failed, delayed };
}

async function getJobs({ status = 'waiting', limit = 50, offset = 0 } = {}) {
  const jobs = await notificationQueue.getJobs([status], offset, offset + limit - 1);
  return jobs.map(job => ({
    id: job.id,
    name: job.name,
    data: job.data,
    status: job.failedReason ? 'failed' : status,
    attemptsMade: job.attemptsMade,
    timestamp: job.timestamp,
    processedOn: job.processedOn,
    finishedOn: job.finishedOn,
    failedReason: job.failedReason,
    returnvalue: job.returnvalue,
  }));
}

async function getJobById(jobId) {
  const job = await notificationQueue.getJob(jobId);
  if (!job) return null;
  
  return {
    id: job.id,
    name: job.name,
    data: job.data,
    attemptsMade: job.attemptsMade,
    timestamp: job.timestamp,
    processedOn: job.processedOn,
    finishedOn: job.finishedOn,
    failedReason: job.failedReason,
    returnvalue: job.returnvalue,
    delay: job.delay,
  };
}

module.exports = {
  notificationQueue,
  addImmediateJob,
  addScheduledJob,
  getQueueStats,
  getJobs,
  getJobById,
};
