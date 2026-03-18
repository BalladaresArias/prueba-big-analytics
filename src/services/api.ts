const BASE_URL = 'http://178.62.234.17/api/v1';

export interface LoginResponse {
  token: string;
  refresh_token: string;
  [key: string]: unknown;
}

export interface ApiError {
  message: string;
  status: number;
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `Error ${res.status}`;
    try {
      const body = await res.json();
      message = body.message || body.detail || message;
    } catch {
      
    }
    throw { message, status: res.status } as ApiError;
  }
  return res.json() as Promise<T>;
}

function authHeaders(): Record<string, string> {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const api = {
  login: (correo: string, contrasena: string) =>
    fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ correo, contrasena }),
    }).then((r) => handleResponse<LoginResponse>(r)),

  refresh: (refresh_token: string) =>
    fetch(`${BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token }),
    }).then((r) => handleResponse<LoginResponse>(r)),

  logout: () =>
    fetch(`${BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify({}),
    }).then((r) => handleResponse<unknown>(r)),

  recuperarContrasena: (correo: string) =>
    fetch(`${BASE_URL}/auth/recuperar-contrasena`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ correo }),
    }).then((r) => handleResponse<unknown>(r)),

  restablecerContrasena: (token: string, nueva_contrasena: string) =>
    fetch(`${BASE_URL}/auth/restablecer-contrasena`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, nueva_contrasena }),
    }).then((r) => handleResponse<unknown>(r)),

  health: () =>
    fetch('http://178.62.234.17/health', {
      headers: { ...authHeaders() },
    }).then((r) => handleResponse<{ ok: boolean; version: string; env: string }>(r)),
};
