import Redis from "ioredis";
import { env } from "./env";

// Client dùng chung cho Cache API thông thường (không bị block)
export const redisClient = new Redis(env.REDIS_URL, {
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
});

// Hàm tạo connection riêng biệt chuyên dụng cho BullMQ Queue và Workers
export const createRedisConnection = () => {
  return new Redis(env.REDIS_URL, {
    maxRetriesPerRequest: null,
    enableReadyCheck: false,
  });
};

redisClient.on("error", (err) => {
  console.error("Redis connection error:", err);
});

redisClient.on("connect", () => {
  console.log("✅ Redis connected");
});
