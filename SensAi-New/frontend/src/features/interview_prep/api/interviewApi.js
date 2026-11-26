const BASE_URL = "http://127.0.0.1:5000/interview";


/**
 * ---------------- FETCH DOMAINS ----------------
 */
export async function fetchDomains() {

  const res = await fetch(`${BASE_URL}/domains`, {
    credentials: "include"
  });

  if (!res.ok) {
    throw new Error("Failed to fetch domains");
  }

  return res.json();
}


/**
 * ---------------- START INTERVIEW ----------------
 */
export async function startInterview({
  domain,
  question_count = 10
}) {

  console.log("📡 Sending to backend:", {
    domain,
    question_count
  });

  const res = await fetch(`${BASE_URL}/start`, {

    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    credentials: "include",

    body: JSON.stringify({
      domain,
      question_count,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(
      data.error || "Failed to start interview"
    );
  }

  return data;
}


/**
 * ---------------- SUBMIT INTERVIEW ----------------
 */
export async function submitInterview({
  answers,
  domain,
  question_count
}) {

  const res = await fetch(`${BASE_URL}/submit`, {

    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    credentials: "include",

    body: JSON.stringify({
      answers,
      domain,
      question_count,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(
      data.error || "Failed to submit interview"
    );
  }

  return data;
}