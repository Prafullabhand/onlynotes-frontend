const API_URL = "http://localhost:5000";

// helper to attach token
function getAuthHeaders(extra = {}) {
  const token = localStorage.getItem("token");
  return token
    ? { ...extra, Authorization: `Bearer ${token}` }
    : { ...extra };
}

// ----------------- AUTH -----------------
export async function login(email, password) {
  try {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return await res.json();
  } catch (err) {
    console.error("Login error:", err);
    return { message: err.message };
  }
}

export async function register(name, email, password) {
  try {
    const res = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    return await res.json();
  } catch (err) {
    console.error("Register error:", err);
    return { message: err.message };
  }
}

export async function logout() {
  try {
    const res = await fetch(`${API_URL}/api/auth/logout`, {
      method: "POST",
      headers: getAuthHeaders(),
    });
    return await res.json();
  } catch (err) {
    console.error("Logout error:", err);
    return { message: err.message };
  }
}

// ----------------- NOTES -----------------
export async function uploadNote(formData) {
  try {
    const res = await fetch(`${API_URL}/api/notes/upload`, {
      method: "POST",
      headers: getAuthHeaders(), // ✅ add token
      body: formData, // don't set Content-Type manually (FormData handles it)
    });
    return await res.json();
  } catch (err) {
    console.error("Upload error:", err);
    return { message: err.message };
  }
}

export async function listNotes() {
  try {
    const res = await fetch(`${API_URL}/api/notes`, {
      headers: getAuthHeaders(), // ✅ add token
    });
    return await res.json();
  } catch (err) {
    console.error("Fetch notes error:", err);
    return [];
  }
}

// file url helper
export function fileUrl(filename) {
  return `${API_URL}/uploads/${filename}`;
}
