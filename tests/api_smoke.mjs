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
const funnels = await readJson("/api/funnels");
const integrations = await readJson("/api/integrations");

const selectedFunnel = funnels.at(0);
const selectedContact = summary.contacts?.at(0);
const selectedIntegration = integrations.at(0);

if (!selectedFunnel?.id) {
  throw new Error("No funnel was available for smoke validation.");
}

if (!selectedContact?.id) {
  throw new Error("No contact was available for smoke validation.");
}

if (!selectedIntegration?.id) {
  throw new Error("No integration was available for smoke validation.");
}

const campaign = await readJson("/api/campaigns", {
  method: "POST",
  headers: {
    "content-type": "application/json"
  },
  body: JSON.stringify({
    name: "Audit-created campaign",
    objective: "Validate API create flow through the smoke harness.",
    targetRegion: "Global",
    dailyVolume: 180,
    funnelId: selectedFunnel.id
  })
});
const funnelEvaluation = await readJson("/api/funnels/evaluate", {
  method: "POST",
  headers: {
    "content-type": "application/json"
  },
  body: JSON.stringify({
    funnelId: selectedFunnel.id,
    contactId: selectedContact.id
  })
});
const integrationProbe = await readJson("/api/integrations/test", {
  method: "POST",
  headers: {
    "content-type": "application/json"
  },
  body: JSON.stringify({
    integrationId: selectedIntegration.id
  })
});
const topology = await readJson("/api/scale/topology");

if (health.status !== "ok") {
  throw new Error("Health endpoint returned non-ok status.");
}

if (!summary.campaigns?.length) {
  throw new Error("Dashboard summary did not include campaigns.");
}

if (campaign.name !== "Audit-created campaign") {
  throw new Error("Campaign creation response did not echo created campaign.");
}

if (!funnelEvaluation.evaluation?.matched || !funnelEvaluation.evaluation?.htmlPreview?.includes("<div")) {
  throw new Error("Funnel evaluation did not return a matched HTML preview.");
}

if (integrationProbe.status !== "connected" || integrationProbe.healthScore < 80) {
  throw new Error("Integration probe did not return a healthy status.");
}

if (!Array.isArray(topology) || !topology.length) {
  throw new Error("Scale topology did not return queue lanes.");
}

console.log("API smoke passed.");
