import { addNotificationJob } from "../queue/queue.producer";
import { generateTraceId } from "../utils/traceId";

export interface CreateNotificationPayload {
  header?: string;
  content: string;
  channels: string[];
  scheduledAt?: string;
}

const VALID_CHANNELS = ["EMAIL", "TELEGRAM", "DISCORD"];

export async function createNotificationJobs(
  payload: CreateNotificationPayload,
) {
  // Validate content
  if (!payload.content || payload.content.trim() === "") {
    throw new Error("content must not be empty");
  }

  // Validate channels
  if (
    !payload.channels ||
    !Array.isArray(payload.channels) ||
    payload.channels.length === 0
  ) {
    throw new Error("channels must be a non-empty array");
  }

  for (const channel of payload.channels) {
    if (!VALID_CHANNELS.includes(channel)) {
      throw new Error(
        `Invalid channel: ${channel}. Must be one of ${VALID_CHANNELS.join(", ")}`,
      );
    }
  }

  // Generate traceId
  const traceId = generateTraceId();

  // Parse scheduledAt
  let scheduledAt: Date | undefined;
  if (payload.scheduledAt) {
    scheduledAt = new Date(payload.scheduledAt);
    if (isNaN(scheduledAt.getTime())) {
      throw new Error("Invalid scheduledAt format");
    }
  }

  // Add jobs for each channel
  for (const channel of payload.channels) {
    await addNotificationJob({
      traceId,
      channel,
      header: payload.header,
      content: payload.content,
      scheduledAt,
    });
  }

  return {
    traceId,
    status: "queued",
    channels: payload.channels,
  };
}
