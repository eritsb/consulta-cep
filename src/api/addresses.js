const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001';

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || 'Erro na requisição.');
  }
  return data;
}

export function listAddresses() {
  return request('/api/addresses');
}

export function getAddress(id) {
  return request(`/api/addresses/${id}`);
}

export function createAddress(payload) {
  return request('/api/addresses', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateAddress(id, payload) {
  return request(`/api/addresses/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deleteAddress(id) {
  return request(`/api/addresses/${id}`, { method: 'DELETE' });
}
