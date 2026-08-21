// Settings Tab Logic

async function loadConfig() {
  try {
    const config = await apiFetch("/api/v1/config");

    if (config.smtpHost)
      document.getElementById("smtpHost").value = config.smtpHost || "";
    if (config.smtpUser)
      document.getElementById("smtpUser").value = config.smtpUser || "";
    if (config.smtpPass)
      document.getElementById("smtpPass").value = config.smtpPass || "";
    if (config.telegramBotToken)
      document.getElementById("telegramBotToken").value =
        config.telegramBotToken || "";
    if (config.discordBotToken)
      document.getElementById("discordBotToken").value =
        config.discordBotToken || "";
  } catch (err) {
    console.error("Failed to load config:", err);
  }
}

async function saveConfig(event) {
  event.preventDefault();

  const config = {
    smtpHost: document.getElementById("smtpHost").value,
    smtpUser: document.getElementById("smtpUser").value,
    smtpPass: document.getElementById("smtpPass").value,
    telegramBotToken: document.getElementById("telegramBotToken").value,
    discordBotToken: document.getElementById("discordBotToken").value,
  };

  try {
    await apiFetch("/api/v1/config", {
      method: "POST",
      body: JSON.stringify(config),
    });
    window.showToast("Lưu cấu hình hệ thống thành công!", "success");
  } catch (err) {
    window.showToast(`Không thể lưu cấu hình: ${err.message}`, "error");
  }
}

async function loadRecipients() {
  const tbody = document.getElementById("recipients-tbody");
  tbody.innerHTML = '<tr><td colspan="5" class="loading">Loading...</td></tr>';

  try {
    const recipients = await apiFetch("/api/v1/recipients");

    if (recipients.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="5" class="loading">No recipients found</td></tr>';
      return;
    }

    tbody.innerHTML = recipients
      .map(
        (r) => `
      <tr>
        <td>${escapeHtml(r.name)}</td>
        <td>${r.email ? escapeHtml(r.email) : "-"}</td>
        <td>${r.telegramChatId ? escapeHtml(r.telegramChatId) : "-"}</td>
        <td>${r.discordId ? escapeHtml(r.discordId) : "-"}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteRecipient('${r.id}')">Delete</button>
        </td>
      </tr>
    `,
      )
      .join("");
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="5" class="loading" style="color: var(--status-error);">Error: ${escapeHtml(err.message)}</td></tr>`;
  }
}

async function addRecipient(event) {
  event.preventDefault();

  const recipient = {
    name: document.getElementById("recipient-name").value,
    email: document.getElementById("recipient-email").value,
    telegramChatId: document.getElementById("recipient-telegram").value,
    discordId: document.getElementById("recipient-discord").value,
  };

  try {
    await apiFetch("/api/v1/recipients", {
      method: "POST",
      body: JSON.stringify(recipient),
    });

    document.getElementById("recipient-name").value = "";
    document.getElementById("recipient-email").value = "";
    document.getElementById("recipient-telegram").value = "";
    document.getElementById("recipient-discord").value = "";

    window.showToast("Đã thêm người nhận mới thành công!", "success");
    loadRecipients();
  } catch (err) {
    window.showToast(`Thêm người nhận thất bại: ${err.message}`, "error");
  }
}

async function deleteRecipient(id) {
  const confirmed = await window.showConfirmDialog({
    title: "Xóa người nhận",
    message:
      "Bạn có chắc chắn muốn xóa người nhận này khỏi danh sách thử nghiệm không?",
    confirmText: "Xóa",
    isDanger: true,
  });

  if (!confirmed) return;

  try {
    await apiFetch(`/api/v1/recipients/${id}`, { method: "DELETE" });
    window.showToast("Đã xóa người nhận thành công", "success");
    loadRecipients();
  } catch (err) {
    window.showToast(`Xóa không thành công: ${err.message}`, "error");
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("smtp-form")?.addEventListener("submit", saveConfig);
  document.getElementById("bot-form")?.addEventListener("submit", saveConfig);
  document
    .getElementById("recipient-form")
    ?.addEventListener("submit", addRecipient);

  loadConfig();
  loadRecipients();
});
