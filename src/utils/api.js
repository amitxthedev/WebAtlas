const rawApi = import.meta.env.VITE_API_URL || '';
const isPrivateLocalApi = /^https?:\/\/(10\.|192\.168\.|127\.|localhost(:\d+)?)/i.test(rawApi);
const API = import.meta.env.PROD
  ? (isPrivateLocalApi ? '' : rawApi)
  : (rawApi || 'http://localhost:5000');

export async function api(path, options = {}) {
  const token = localStorage.getItem('webatlas_admin_token') || sessionStorage.getItem('webatlas_admin_token') || '';
  const headers = { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(options.headers || {}) };
  if (token && !headers.Authorization) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export { API };
