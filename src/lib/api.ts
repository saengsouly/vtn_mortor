export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function handleResponse(res: Response) {
  if (!res.ok) {
    try {
      const body = await res.json();
      throw body;
    } catch (e) {
      throw new Error(await res.text());
    }
  }
  return res.json();
}

export async function fetchBrands() {
  const res = await fetch(`${API_BASE}/api/brands`);
  return handleResponse(res);
}

export async function fetchBrand(id: number | string) {
  const res = await fetch(`${API_BASE}/api/brands/${id}`);
  return handleResponse(res);
}

export async function createBrand(payload: { brand_name: string }) {
  const res = await fetch(`${API_BASE}/api/brands`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function updateBrand(id: number | string, payload: { brand_name: string }) {
  const res = await fetch(`${API_BASE}/api/brands/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function deleteBrand(id: number | string) {
  const res = await fetch(`${API_BASE}/api/brands/${id}`, { method: 'DELETE' });
  return handleResponse(res);
}
