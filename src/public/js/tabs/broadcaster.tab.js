// Broadcaster Tab Logic

let countdownInterval = null;

function formatRemainingTime(ms) {
  if (ms <= 0) return "0 phút";

  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  const parts = [];
  if (days > 0) parts.push(`${days} ngày`);
  if (hours > 0) parts.push(`${hours} giờ`);
  if (minutes > 0) parts.push(`${minutes} phút`);

  return parts.join(", ");
}

function updateCountdown() {
  const scheduledAtInput = document.getElementById("scheduledAt");
  const countdownEl = document.getElementById("countdown");
  const errorEl = document.getElementById("schedule-error");

  if (!scheduledAtInput.value) {
    countdownEl.textContent = "";
    errorEl.style.display = "none";
    return;
  }

  const scheduledAt = new Date(scheduledAtInput.value);
  const now = new Date();
  const diff = scheduledAt.getTime() - now.getTime();

  if (diff < 0) {
    countdownEl.textContent = "";
    errorEl.style.display = "block";
    errorEl.textContent =
      "⚠️ Scheduled time is in the past! Please choose a future time.";
  } else {
    errorEl.style.display = "none";
    countdownEl.textContent = `⏰ Tin nhắn sẽ được gửi sau ${formatRemainingTime(diff)}`;
  }
}

async function sendBroadcast(event) {
  event.preventDefault();
  const header = document.getElementById("broadcast-header").value.trim();
  const content = document.getElementById("broadcast-content").value;
  const channels = Array.from(
    document.querySelectorAll('input[name="channel"]:checked'),
  ).map((c) => c.value);
  const scheduledAtInput = document.getElementById("scheduledAt");

  if (!content.trim()) {
    window.showToast("Vui lòng nhập nội dung thông báo!", "warning");
    return;
  }

  if (channels.length === 0) {
    window.showToast("Vui lòng chọn ít nhất 1 kênh để gửi!", "warning");
    return;
  }

  if (scheduledAtInput.value) {
    const scheduledAt = new Date(scheduledAtInput.value);
    if (scheduledAt.getTime() < Date.now()) {
      window.showToast("Thời gian lên lịch phải ở tương lai!", "warning");
      return;
    }
  }

  const payload = { content, header, channels };
  if (scheduledAtInput.value) {
    payload.scheduledAt = new Date(scheduledAtInput.value).toISOString();
  }

  const resultBox = document.getElementById("broadcast-result");

  try {
    const result = await apiFetch("/api/v1/notifications", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    resultBox.style.display = "block";
    resultBox.className = "result-box";
    resultBox.innerHTML = `
      <strong>✅ Notification queued successfully!</strong><br>
      <span>TraceId: <code>${result.traceId}</code></span><br>
      <span>Status: ${result.status}</span><br>
      <span>Channels: ${result.channels.join(", ")}</span>
    `;

    window.showToast(
      "Đã khởi tạo tiến trình gửi thông báo thành công!",
      "success",
    );
  } catch (err) {
    resultBox.style.display = "block";
    resultBox.className = "result-box error";
    resultBox.innerHTML = `<strong>❌ Failed to send:</strong> ${escapeHtml(err.message)}`;
    window.showToast(`Gửi thông báo thất bại: ${err.message}`, "error");
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", () => {
  document
    .getElementById("broadcast-form")
    ?.addEventListener("submit", sendBroadcast);
  document
    .getElementById("scheduledAt")
    ?.addEventListener("change", updateCountdown);

  countdownInterval = setInterval(updateCountdown, 1000);
});
