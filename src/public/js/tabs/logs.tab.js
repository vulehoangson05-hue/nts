// Logs Tab Logic

let currentPage = 1;
let totalPages = 1;

async function loadLogs(page = 1) {
  const tbody = document.getElementById("logs-tbody");
  tbody.innerHTML = '<tr><td colspan="5" class="loading">Loading...</td></tr>';

  const traceId = document.getElementById("log-traceId").value.trim();
  const status = document.getElementById("log-status").value;

  let url = `/api/v1/logs?page=${page}&limit=20`;
  if (traceId) url += `&traceId=${encodeURIComponent(traceId)}`;
  if (status) url += `&status=${encodeURIComponent(status)}`;

  try {
    const result = await apiFetch(url);

    if (result.data.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="5" class="loading">No logs found</td></tr>';
    } else {
      tbody.innerHTML = result.data
        .map(
          (log) => `
        <tr class="${log.status === "FAILED" ? "clickable" : ""}" 
            ${log.status === "FAILED" ? `onclick="showErrorDetail('${log.id}')"` : ""}>
          <td><code>${escapeHtml(log.traceId)}</code></td>
          <td>${escapeHtml(log.channel)}</td>
          <td>
            <span class="status-badge status-${log.status}">${log.status}</span>
          </td>
          <td>${log.scheduledFor ? new Date(log.scheduledFor).toLocaleString() : "-"}</td>
          <td>${new Date(log.createdAt).toLocaleString()}</td>
        </tr>
      `,
        )
        .join("");
    }

    currentPage = result.page;
    totalPages = Math.ceil(result.total / result.limit);
    document.getElementById("page-info").textContent =
      `Page ${currentPage} of ${totalPages || 1}`;

    document.getElementById("btn-prev-page").disabled = currentPage <= 1;
    document.getElementById("btn-next-page").disabled =
      currentPage >= totalPages;
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="5" class="loading" style="color: var(--status-error);">Error: ${escapeHtml(err.message)}</td></tr>`;
  }
}

async function showErrorDetail(logId) {
  try {
    const result = await apiFetch("/api/v1/logs?limit=100");
    const log = result.data.find((l) => l.id === logId);

    if (log && log.errorDetail) {
      document.getElementById("error-detail-content").textContent =
        log.errorDetail;
      document.getElementById("error-modal").style.display = "flex";
    }
  } catch (err) {
    window.showToast(`Không thể lấy chi tiết lỗi: ${err.message}`, "error");
  }
}

function closeErrorModal() {
  document.getElementById("error-modal").style.display = "none";
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", () => {
  document
    .getElementById("btn-search-logs")
    ?.addEventListener("click", () => loadLogs(1));

  document.getElementById("log-traceId")?.addEventListener("keypress", (e) => {
    if (e.key === "Enter") loadLogs(1);
  });

  document.getElementById("btn-prev-page")?.addEventListener("click", () => {
    if (currentPage > 1) loadLogs(currentPage - 1);
  });

  document.getElementById("btn-next-page")?.addEventListener("click", () => {
    if (currentPage < totalPages) loadLogs(currentPage + 1);
  });

  loadLogs(1);
});
