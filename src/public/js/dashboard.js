// Dashboard Main Logic & Global Dialog Helpers

// --- Global UI Helpers (Toast & Custom Dialogs) ---
window.showToast = function (message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;

  const iconMap = {
    success: "✅",
    error: "❌",
    warning: "⚠️",
    info: "ℹ️",
  };

  toast.innerHTML = `<span>${iconMap[type] || "ℹ️"} ${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(20px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
};

window.showConfirmDialog = function ({
  title = "Xác nhận thao tác",
  message = "Bạn có chắc chắn muốn thực hiện không?",
  confirmText = "Xác nhận",
  cancelText = "Hủy bỏ",
  isDanger = true,
}) {
  return new Promise((resolve) => {
    const modal = document.getElementById("confirm-modal");
    const titleEl = document.getElementById("confirm-title");
    const msgEl = document.getElementById("confirm-message");
    const cancelBtn = document.getElementById("btn-confirm-cancel");
    const submitBtn = document.getElementById("btn-confirm-submit");

    titleEl.textContent = title;
    msgEl.textContent = message;
    cancelBtn.textContent = cancelText;
    submitBtn.textContent = confirmText;
    submitBtn.className = isDanger ? "btn btn-danger" : "btn btn-primary";

    modal.style.display = "flex";

    const cleanup = () => {
      modal.style.display = "none";
      cancelBtn.removeEventListener("click", onCancel);
      submitBtn.removeEventListener("click", onSubmit);
    };

    const onCancel = () => {
      cleanup();
      resolve(false);
    };
    const onSubmit = () => {
      cleanup();
      resolve(true);
    };

    cancelBtn.addEventListener("click", onCancel);
    submitBtn.addEventListener("click", onSubmit);
  });
};

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", () => {
  // --- Theme Toggle Logic ---
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-toggle-label");
  const savedTheme = localStorage.getItem("theme") || "dark";

  if (savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
    if (themeLabel) themeLabel.textContent = "LIGHT MODE";
  } else {
    document.documentElement.removeAttribute("data-theme");
    if (themeLabel) themeLabel.textContent = "DARK MODE";
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isLight =
        document.documentElement.getAttribute("data-theme") === "light";
      if (isLight) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("theme", "dark");
        if (themeLabel) themeLabel.textContent = "DARK MODE";
      } else {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light");
        if (themeLabel) themeLabel.textContent = "LIGHT MODE";
      }
    });
  }

  // --- Tab Switching Logic ---
  const tabButtons = document.querySelectorAll(".nav-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabName = btn.dataset.tab;
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      tabContents.forEach((content) => {
        content.classList.remove("active");
        if (content.id === `tab-${tabName}`) {
          content.classList.add("active");
        }
      });
    });
  });

  // --- Modal Close Backdrop ---
  const modals = document.querySelectorAll(".modal");
  modals.forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.style.display = "none";
    });
  });
});
