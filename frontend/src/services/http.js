import { env } from "@/config/env";

export class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

/** Client HTTP unique. Le token JWT (plus tard) se passe via l'option `token`. */
export async function http(path, { method = "GET", body, token, signal } = {}) {
  const res = await fetch(`${env.apiUrl}${path}`, {
    method, signal,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) throw new ApiError(res.status, (await res.json().catch(() => ({}))).message ?? res.statusText);
  return res.json();
}
