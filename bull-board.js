const express = require("express");
const { createBullBoard } = require("@bull-board/api");
const { BullMQAdapter } = require("@bull-board/api/bullMQAdapter");
const { ExpressAdapter } = require("@bull-board/express");
const { Queue } = require("bullmq");
const Redis = require("ioredis");

// Kết nối Redis (dùng chung với service chính)
const redisUrl = process.env.REDIS_URL || "redis://localhost:6379";
const connection = new Redis(redisUrl);

// Queue của bạn (tên phải khớp với queue.producer.ts)
const notificationQueue = new Queue("notification-queue", { connection });

// Cấu hình Bull Board
const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath("/admin/queues");

createBullBoard({
  queues: [new BullMQAdapter(notificationQueue)],
  serverAdapter,
});

// Tạo Express app
const app = express();

// Gắn Bull Board vào route /admin/queues
app.use("/admin/queues", serverAdapter.getRouter());

// Chạy trên cổng 3001 (có thể đổi nếu muốn)
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`📊 Bull Board running on http://localhost:${PORT}/admin/queues`);
});

// Xử lý lỗi kết nối Redis
connection.on("error", (err) => {
  console.error("Redis connection error:", err);
});
