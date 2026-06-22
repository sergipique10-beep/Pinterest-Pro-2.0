
const ACCESS_KEY = '5SGzaUpWvLOWj2f4BfE6O7vD-gIJPZjivRVf4m5lBdc';

const BASE_URL = 'https://api.unsplash.com';

async function apiFetch(endpoint) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { Authorization: `Client-ID ${ACCESS_KEY}` },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.errors?.[0] ?? `Error ${res.status}`);
  }

  return res.json();
}

export async function getPhotos(page = 1, perPage = 30) {
  return apiFetch(`/photos?page=${page}&per_page=${perPage}&order_by=popular`);
}

export async function searchPhotos(query, page = 1, perPage = 30) {
  const data = await apiFetch(
    `/search/photos?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}`
  );
  return { photos: data.results, total: data.total };
}
