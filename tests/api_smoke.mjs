const baseUrl = process.env.API_BASE_URL ?? "http://127.0.0.1:4000";

async function readJson(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options);

  if (!response.ok) {
    throw new Error(`Request failed for ${path}: ${response.status}`);
  }

  return response.json();
}

const health = await readJson("/api/health");
const summary = await readJson("/api/dashboard/summary");
const campaign = await readJson("/api/campaigns", {
  method: "POST",
  headers: {
    "content-type": "application/json"
  },
  body: JSON.stringify({
    name: "Audit-created campaign",
    objective: "Validate API create flow through the smoke harness.",
    targetRegion: "Global",
    dailyVolume: 180
  })
});

if (health.status !== "ok") {
  throw new Error("Health endpoint returned non-ok status.");
}

if (!summary.campaigns?.length) {
  throw new Error("Dashboard summary did not include campaigns.");
}

if (campaign.name !== "Audit-created campaign") {
  throw new Error("Campaign creation response did not echo created campaign.");
}

console.log("API smoke passed.");
