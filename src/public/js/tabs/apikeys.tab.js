// API Keys Tab Logic

async function loadApiKeys() {
  const tbody = document.getElementById("apikeys-tbody");
  tbody.innerHTML = '<tr><td colspan="5" class="loading">Loading...</td></tr>';

  try {
    const keys = await apiFetch("/api/v1/apikeys");

    if (keys.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="5" class="loading">No API keys found</td></tr>';
      return;
    }

    tbody.innerHTML = keys
      .map(
        (key) => `
      <tr>
        <td>${escapeHtml(key.name)}</td>
        <td>
          <span class="status-badge ${key.isActive ? "status-active" : "status-inactive"}">
            ${key.isActive ? "ACTIVE" : "REVOKED"}
          </span>
        </td>
        <td>${key.lastUsedAt ? new Date(key.lastUsedAt).toLocaleString() : "Never"}</td>
        <td>${new Date(key.createdAt).toLocaleString()}</td>
        <td>
          <div class="table-actions">
            <button 
              class="btn btn-secondary btn-sm" 
              onclick="toggleApiKey('${key.id}')"
              title="${key.isActive ? "Revoke Key" : "Activate Key"}"
            >
              ${
                key.isActive
                  ? `<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>`
                  : `<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
              }
              <span class="btn-text">${key.isActive ? "Revoke" : "Activate"}</span>
            </button>
            <button 
              class="btn btn-danger btn-sm" 
              onclick="deleteApiKey('${key.id}')"
              title="Delete Key"
            >
              <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              <span class="btn-text">Delete</span>
            </button>
          </div>
        </td>
      </tr>
    `,
      )
      .join("");
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="5" class="loading" style="color: var(--status-error);">Error: ${escapeHtml(err.message)}</td></tr>`;
  }
}

async function generateNewKey() {
  try {
    const result = await apiFetch("/api/v1/apikeys/generate", {
      method: "POST",
      body: { name: `Key ${new Date().toLocaleString()}` },
    });

    document.getElementById("new-key-value").textContent = result.rawKey;
    document.getElementById("key-modal").style.display = "flex";

    localStorage.setItem("apiKey", result.rawKey);
    window.showToast("API Key mới đã được tạo và lưu thành công!", "success");

    loadApiKeys();
  } catch (err) {
    window.showToast(`Lỗi tạo API Key: ${err.message}`, "error");
  }
}

async function toggleApiKey(id) {
  try {
    await apiFetch(`/api/v1/apikeys/${id}/toggle`, {
      method: "PATCH",
      body: {},
    });
    window.showToast("Cập nhật trạng thái API Key thành công", "success");
    loadApiKeys();
  } catch (err) {
    window.showToast(`Không thể đổi trạng thái: ${err.message}`, "error");
  }
}

async function deleteApiKey(id) {
  const confirmed = await window.showConfirmDialog({
    title: "Xóa API Key",
    message:
      "Bạn có chắc chắn muốn xóa API Key này không? Hành động này không thể khôi phục.",
    confirmText: "Xóa ngay",
    isDanger: true,
  });

  if (!confirmed) return;

  try {
    await apiFetch(`/api/v1/apikeys/${id}`, { method: "DELETE" });
    window.showToast("Đã xóa API Key thành công", "success");
    loadApiKeys();
  } catch (err) {
    window.showToast(`Xóa API Key thất bại: ${err.message}`, "error");
  }
}

async function clearAllApiKeys() {
  const confirmed = await window.showConfirmDialog({
    title: "⚠️ CẢNH BÁO: Xóa toàn bộ API Key",
    message:
      "Bạn có chắc chắn muốn XÓA SẠCH toàn bộ API Key trong hệ thống không? Tất cả dịch vụ kết nối sẽ ngừng hoạt động lập tức.",
    confirmText: "Xóa tất cả",
    isDanger: true,
  });

  if (!confirmed) return;

  try {
    await apiFetch("/api/v1/apikeys", { method: "DELETE" });
    localStorage.removeItem("apiKey");

    window.showToast(
      "🧹 Đã xóa sạch toàn bộ API Key khỏi hệ thống!",
      "success",
    );
    loadApiKeys();
  } catch (err) {
    window.showToast(`Thất bại: ${err.message}`, "error");
  }
}

function closeKeyModal() {
  document.getElementById("key-modal").style.display = "none";
}

function copyKeyToClipboard() {
  const keyValue = document.getElementById("new-key-value").textContent;
  navigator.clipboard.writeText(keyValue).then(() => {
    const btn = document.getElementById("btn-copy-key");
    btn.textContent = "✅ Copied!";
    window.showToast("Đã sao chép API Key vào khay nhớ tạm", "success");
    setTimeout(() => {
      btn.textContent = "📋 Copy";
    }, 2000);
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", () => {
  document
    .getElementById("btn-generate-key")
    ?.addEventListener("click", generateNewKey);
  document
    .getElementById("btn-clear-all-keys")
    ?.addEventListener("click", clearAllApiKeys);
  document
    .getElementById("btn-copy-key")
    ?.addEventListener("click", copyKeyToClipboard);

  loadApiKeys();
});
