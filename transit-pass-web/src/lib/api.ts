const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api';

// ── Helpers ────────────────────────────────────────────────────────────────────

async function apiFetch(path: string, token: string, options: RequestInit = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...(options.headers as Record<string, string> | undefined),
    },
    cache: 'no-store',
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message ?? `Erreur ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

// ── Public ─────────────────────────────────────────────────────────────────────

export interface Category {
  id: string;
  value: string;
  label: string;
  group: string;
  hasImei: boolean;
}

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${API_BASE}/categories`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export async function checkDeclaration(number: string) {
  const res = await fetch(`${API_BASE}/declarations/check/${encodeURIComponent(number)}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error('Erreur serveur');
  }
  return res.json();
}

export async function submitDeclaration(body: unknown) {
  const res = await fetch(`${API_BASE}/declarations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? 'Erreur serveur');
  return data;
}

// ── Auth ───────────────────────────────────────────────────────────────────────

export async function login(email: string, password: string) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
    cache: 'no-store',
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? 'Identifiants invalides');
  return data as { accessToken: string; user: { id: string; fullName: string; email: string; role: string; channel: string | null } };
}

export async function getMe(token: string) {
  return apiFetch('/auth/me', token) as Promise<{
    id: string; fullName: string; email: string;
    role: string; channel: string | null; permissions: string[];
  }>;
}

// ── Dashboard ──────────────────────────────────────────────────────────────────

export async function getDashboard(token: string) {
  return apiFetch('/dashboard', token);
}

// ── Declarations ───────────────────────────────────────────────────────────────

export async function getDeclarations(token: string, params?: { status?: string; type?: string; channel?: string }) {
  const qs = new URLSearchParams();
  if (params?.status) qs.set('status', params.status);
  if (params?.type) qs.set('type', params.type);
  if (params?.channel) qs.set('channel', params.channel);
  const query = qs.toString() ? `?${qs.toString()}` : '';
  return apiFetch(`/declarations${query}`, token);
}

export async function getDeclaration(token: string, id: string) {
  return apiFetch(`/declarations/${id}`, token);
}

export async function examineDeclaration(token: string, id: string) {
  return apiFetch(`/declarations/${id}/examine`, token, { method: 'POST' });
}

export async function updateDeclarationStatus(token: string, id: string, status: string) {
  return apiFetch(`/declarations/${id}/status`, token, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

// ── Taxes ──────────────────────────────────────────────────────────────────────

export async function addTax(token: string, declarationId: string, body: unknown) {
  return apiFetch(`/declarations/${declarationId}/taxes`, token, {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export async function deleteTax(token: string, taxId: string) {
  return apiFetch(`/taxes/${taxId}`, token, { method: 'DELETE' });
}

// ── Tax rules ──────────────────────────────────────────────────────────────────

export async function getTaxRules(token: string, onlyActive = true) {
  const q = onlyActive ? '?active=true' : '';
  return apiFetch(`/tax-rules${q}`, token);
}

export async function createTaxRule(token: string, body: unknown) {
  return apiFetch('/tax-rules', token, { method: 'POST', body: JSON.stringify(body) });
}

export async function deactivateTaxRule(token: string, id: string) {
  return apiFetch(`/tax-rules/${id}`, token, { method: 'DELETE' });
}

export async function activateTaxRule(token: string, id: string) {
  return apiFetch(`/tax-rules/${id}`, token, {
    method: 'PATCH',
    body: JSON.stringify({ isActive: true }),
  });
}

// ── Users ──────────────────────────────────────────────────────────────────────

export async function getUsers(token: string) {
  return apiFetch('/users', token);
}

export async function createUser(token: string, body: unknown) {
  return apiFetch('/users', token, { method: 'POST', body: JSON.stringify(body) });
}

export async function deactivateUser(token: string, id: string) {
  return apiFetch(`/users/${id}`, token, { method: 'DELETE' });
}

export async function getRoles(token: string): Promise<{
  id: string;
  name: string;
  rolePermissions: { permission: { id: string; name: string } }[];
  _count: { users: number };
}[]> {
  return apiFetch('/users/roles', token);
}

export async function getPermissions(token: string): Promise<{ id: string; name: string }[]> {
  return apiFetch('/users/permissions', token);
}

export async function createRole(token: string, body: { name: string; permissionIds: string[] }) {
  return apiFetch('/users/roles', token, { method: 'POST', body: JSON.stringify(body) });
}

export async function updateRolePermissions(token: string, roleId: string, permissionIds: string[]) {
  return apiFetch(`/users/roles/${roleId}/permissions`, token, {
    method: 'PATCH',
    body: JSON.stringify({ permissionIds }),
  });
}

// ── Payments ───────────────────────────────────────────────────────────────

export async function initiatePayment(
  declarationId: string,
  body: { method: string; phone: string; operator: string },
) {
  const res = await fetch(`${API_BASE}/declarations/${declarationId}/payment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? 'Erreur lors du paiement');
  return data;
}

// ── Parcel receptions ──────────────────────────────────────────────────────────

export async function getParcelReceptions(token: string) {
  return apiFetch('/parcel-receptions', token);
}

export async function createParcelReception(token: string, body: unknown) {
  return apiFetch('/parcel-receptions', token, {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

// ── Categories (admin) ─────────────────────────────────────────────────────────

export interface AdminCategory {
  id: string;
  value: string;
  label: string;
  group: string;
  hasImei: boolean;
  sortOrder: number;
  isActive: boolean;
  _count: { taxRules: number };
}

export async function getAdminCategories(token: string): Promise<AdminCategory[]> {
  return apiFetch('/categories/admin', token);
}

export async function createCategory(token: string, body: unknown) {
  return apiFetch('/categories', token, { method: 'POST', body: JSON.stringify(body) });
}

export async function toggleCategory(token: string, id: string) {
  return apiFetch(`/categories/${id}`, token, { method: 'DELETE' });
}
