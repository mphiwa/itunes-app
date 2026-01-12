const BASE_URL = "http://localhost:8080";

export async function getToken() {
  const response = await fetch(`${BASE_URL}/api/token`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Failed to get token");
  }

  const data = await response.json();
  return data.token;
}

export async function searchAlbums(query, mediaType, token) {
  const url = `${BASE_URL}/api/search?term=${encodeURIComponent(
    query
  )}&media=${encodeURIComponent(mediaType)}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Search request failed");
  }

  const data = await response.json();
  return data.results;
}
