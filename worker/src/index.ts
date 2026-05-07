import { buildDashboardSnapshot } from "@sameer/outreach-shared";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";

type DispatchRecommendation = {
  sender: string;
  action: "scale" | "steady" | "cooldown";
  nextBatch: number;
};

function buildDispatchRecommendations(): DispatchRecommendation[] {
  const snapshot = buildDashboardSnapshot();

  return snapshot.routing.map((route) => {
    const action: DispatchRecommendation["action"] =
      route.state === "scale" || route.state === "steady" || route.state === "cooldown" ? route.state : "steady";

    return {
      sender: route.mailbox,
      action,
      nextBatch: action === "scale" ? 45 : action === "steady" ? 28 : 12
    };
  });
}

async function main() {
  const snapshot = buildDashboardSnapshot();
  const dispatchPlan = {
    generatedAt: new Date().toISOString(),
    queueHealth: {
      waiting: 148,
      delayed: 34,
      retries: 6
    },
    recommendations: buildDispatchRecommendations(),
    campaignCoverage: snapshot.campaigns.map((campaign) => ({
      id: campaign.id,
      name: campaign.name,
      dailyVolume: campaign.dailyVolume,
      status: campaign.status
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
