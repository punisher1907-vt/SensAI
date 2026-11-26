const BASE_URL = "http://localhost:5000/market-insights";

export async function fetchMarketDomains() {
  const res = await fetch(`${BASE_URL}/domains`);
  if (!res.ok) throw new Error("Failed to fetch market domains");
  return res.json();
}

export async function fetchMarketInsightsByRole(role) {
  const res = await fetch(`${BASE_URL}/${encodeURIComponent(role)}`);
  if (!res.ok) throw new Error("Failed to fetch market insights");
  return res.json();
}
