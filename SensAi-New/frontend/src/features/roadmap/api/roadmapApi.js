const BASE_URL = "http://127.0.0.1:5000/roadmap";

/**
 * Fetch all roadmap domains
 */
export async function fetchRoadmapDomains() {
  const response = await fetch(`${BASE_URL}/domains`);

  if (!response.ok) {
    throw new Error("Failed to fetch roadmap domains");
  }

  return response.json();
}

/**
 * Fetch full roadmap for a specific domain
 */
export async function fetchRoadmapByDomain(domain) {
  const encodedDomain = encodeURIComponent(domain);

  const response = await fetch(`${BASE_URL}/${encodedDomain}`);

  if (!response.ok) {
    throw new Error("Roadmap not found");
  }

  return response.json();
}
