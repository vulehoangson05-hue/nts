// API Fetch wrapper with Basic Auth
const DASHBOARD_USER = "admin";
const DASHBOARD_PASS = "change_me_strong_password_123";

function getBasicAuthHeader() {
  const credentials = btoa(`${DASHBOARD_USER}:${DASHBOARD_PASS}`);
  return `Basic ${credentials}`;
}

function getApiKey() {
  return localStorage.getItem("apiKey") || "";
}

async function apiFetch(url, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    Authorization: getBasicAuthHeader(),
    ...(options.headers || {}),
  };

  // Nếu là route notification, thêm x-api-key
  if (url.startsWith("/api/v1/notifications")) {
    const apiKey = getApiKey();
    if (apiKey) {
      headers["x-api-key"] = apiKey;
    } else {
      console.warn("⚠️ No API key found in localStorage");
    }
  }

  // Xử lý body: nếu options.body là object, chuyển thành JSON
  let body = options.body;
  if (body && typeof body === "object") {
    body = JSON.stringify(body);
  }

  const response = await fetch(url, {
    ...options,
    headers,
    body,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP ${response.status}`);
  }

  return response.json();
}
