import { Queue } from "bullmq";
import { createRedisConnection } from "../config/redis"; // Đổi import
import { calculateDelay } from "../utils/time";

export const notificationQueue = new Queue("notification-queue", {
  connection: createRedisConnection(), // TẠO CONNECTION MỚI
  defaultJobOptions: {
    removeOnComplete: true,
    removeOnFail: true,
  },
});

export interface NotificationJobPayload {
  traceId: string;
  channel: string;
  header?: string;
  content: string;
  scheduledAt?: Date;
}

export async function addNotificationJob(
  payload: NotificationJobPayload,
): Promise<void> {
  let delay = 0;

  if (payload.scheduledAt) {
    delay = calculateDelay(payload.scheduledAt);
    if (delay < 0) {
      throw new Error("scheduledAt must be in the future");
    }
  }

  const jobData = {
    traceId: payload.traceId,
    channel: payload.channel,
    header: payload.header,
    content: payload.content,
    scheduledAt: payload.scheduledAt,
  };

  await notificationQueue.add("send-notification", jobData, { delay });
}
