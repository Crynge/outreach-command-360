import { buildDashboardSnapshot } from "@sameer/axiomreach-shared";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";

type DispatchRecommendation = {
  sender: string;
  action: "scale" | "steady" | "cooldown";
  nextBatch: number;
  funnelId: string;
};

function buildDispatchRecommendations(): DispatchRecommendation[] {
  const snapshot = buildDashboardSnapshot();

  return snapshot.routing.map((route, index) => {
    const action: DispatchRecommendation["action"] =
      route.state === "scale" || route.state === "steady" || route.state === "cooldown" ? route.state : "steady";

    return {
      sender: route.mailbox,
      action,
      nextBatch: action === "scale" ? 45 : action === "steady" ? 28 : 12,
      funnelId: snapshot.campaigns[index % snapshot.campaigns.length].funnelId
    };
  });
}

async function main() {
  const snapshot = buildDashboardSnapshot();
  const dispatchPlan = {
    generatedAt: new Date().toISOString(),
    productName: snapshot.team.productName,
    queueHealth: {
      waiting: 148,
      delayed: 34,
      retries: 6,
      shardCount: snapshot.scaleTopology.length
    },
    recommendations: buildDispatchRecommendations(),
    campaignCoverage: snapshot.campaigns.map((campaign) => ({
      id: campaign.id,
      name: campaign.name,
      dailyVolume: campaign.dailyVolume,
      status: campaign.status,
      funnelId: campaign.funnelId
    })),
    scaleTopology: snapshot.scaleTopology,
    integrationMesh: snapshot.integrations.map((integration) => ({
      id: integration.id,
      name: integration.name,
      status: integration.status,
      throughput: integration.throughput
    }))
  };

  const outputPath = join(process.cwd(), "dispatch-report.json");
  await writeFile(outputPath, JSON.stringify(dispatchPlan, null, 2), "utf8");

  console.log(`Dispatch report written to ${outputPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
