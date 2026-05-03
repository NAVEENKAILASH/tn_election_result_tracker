const TOTAL_CONSTITUENCIES = 234;
const BATCH_SIZE = 234;
const REQUEST_TIMEOUT_MS = 5000;
const CACHE_SECONDS = 20;

const ECI_BASE_CANDIDATES = [
  "https://results.eci.gov.in/AcResultGenMay2026/",
  "https://results.eci.gov.in/AcResultsMay2026/",
  "https://results.eci.gov.in/ResultAcGenMay2026/",
  "https://results.eci.gov.in/AcResultGen2026/",
];

function decodeEntities(value = "") {
  return value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(value = "") {
  return decodeEntities(value.replace(/<[^>]*>/g, " "));
}

async function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "user-agent": "Mozilla/5.0 ElectionDashboard/1.0",
        "accept": "text/html,application/xhtml+xml",
      },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.text();
  } finally {
    clearTimeout(timeout);
  }
}

async function detectBaseUrl() {
  for (const baseUrl of ECI_BASE_CANDIDATES) {
    try {
      const html = await fetchWithTimeout(`${baseUrl}ConstituencywiseS221.htm`);
      if (html && (html.includes("Constituency") || html.includes("Status"))) {
        return baseUrl;
      }
    } catch {
      // Try the next known ECI path.
    }
  }
  return null;
}

function parseConstituencyHtml(html, acNumber) {
  const candidates = [];
  const rowMatches = html.match(/<tr[\s\S]*?<\/tr>/gi) || [];

  for (const row of rowMatches) {
    const cells = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map(match => stripTags(match[1]));
    if (cells.length < 5) continue;

    const candidate = {
      name: cells[0],
      party: cells[1],
      evmVotes: parseInt(cells[2]?.replace(/,/g, "") || "0", 10),
      postalVotes: parseInt(cells[3]?.replace(/,/g, "") || "0", 10),
      totalVotes: parseInt(cells[4]?.replace(/,/g, "") || "0", 10),
      status: cells[5] || "",
    };

    if (candidate.name && candidate.party && candidate.name.toLowerCase() !== "total") {
      candidates.push(candidate);
    }
  }

  candidates.sort((a, b) => b.totalVotes - a.totalVotes);
  const leader = candidates[0];
  const runnerUp = candidates[1];
  const margin = leader && runnerUp ? leader.totalVotes - runnerUp.totalVotes : 0;

  let status = "AWAITED";
  if (leader) {
    const lowerHtml = html.toLowerCase();
    if (lowerHtml.includes("result declared") || leader.status.toLowerCase().includes("won")) status = "WON";
    else if (leader.totalVotes > 0) status = "LEADING";
  }

  return { acNumber, candidates, leader, runnerUp, margin, status };
}

async function fetchConstituency(baseUrl, acNumber) {
  try {
    const html = await fetchWithTimeout(`${baseUrl}ConstituencywiseS22${acNumber}.htm`);
    return parseConstituencyHtml(html, acNumber);
  } catch (error) {
    return {
      acNumber,
      candidates: [],
      margin: 0,
      status: "AWAITED",
      error: error.message,
    };
  }
}

export default async function handler(request, response) {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (request.method === "OPTIONS") {
    response.status(204).end();
    return;
  }

  if (request.method !== "GET") {
    response.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }

  const startedAt = Date.now();
  const baseUrl = await detectBaseUrl();

  if (!baseUrl) {
    response.setHeader("Cache-Control", "s-maxage=10, stale-while-revalidate=30");
    response.status(200).json({
      ok: false,
      baseUrl: null,
      updatedAt: new Date().toISOString(),
      durationMs: Date.now() - startedAt,
      results: {},
      error: "ECI results URL not active yet",
    });
    return;
  }

  const results = {};
  for (let ac = 1; ac <= TOTAL_CONSTITUENCIES; ac += BATCH_SIZE) {
    const batch = Array.from(
      { length: Math.min(BATCH_SIZE, TOTAL_CONSTITUENCIES - ac + 1) },
      (_, index) => fetchConstituency(baseUrl, ac + index),
    );
    const settled = await Promise.allSettled(batch);
    settled.forEach((item, index) => {
      const acNumber = ac + index;
      results[acNumber] = item.status === "fulfilled"
        ? item.value
        : { acNumber, candidates: [], margin: 0, status: "AWAITED", error: item.reason?.message || "Fetch failed" };
    });
  }

  response.setHeader("Cache-Control", `s-maxage=${CACHE_SECONDS}, stale-while-revalidate=60`);
  response.status(200).json({
    ok: true,
    baseUrl,
    updatedAt: new Date().toISOString(),
    durationMs: Date.now() - startedAt,
    results,
  });
}
