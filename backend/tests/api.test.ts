import request from "supertest";
import { describe, expect, it } from "vitest";

import { createApp } from "../src/app.js";

const app = createApp();

describe("AxiomReach Hyperflow API", () => {
  it("returns dashboard summary with integrations and funnels", async () => {
    const response = await request(app).get("/api/dashboard/summary");

    expect(response.status).toBe(200);
    expect(response.body.kpis.deliveryRate).toBeGreaterThan(90);
    expect(response.body.campaigns).toHaveLength(3);
    expect(response.body.integrations.length).toBeGreaterThan(5);
    expect(response.body.funnels.length).toBeGreaterThan(2);
  });

  it("creates campaigns with funnel attachment", async () => {
    const response = await request(app).post("/api/campaigns").send({
      name: "New Enterprise Push",
      objective: "Open executive conversations in Europe with founder-led personalization.",
      targetRegion: "Europe",
      dailyVolume: 220,
      funnelId: "fnl_01"
    });

    expect(response.status).toBe(201);
    expect(response.body.name).toBe("New Enterprise Push");
    expect(response.body.funnelId).toBe("fnl_01");
  });

  it("generates contact icebreakers", async () => {
    const response = await request(app).post("/api/icebreakers/generate").send({
      contactId: "ct_01"
    });

    expect(response.status).toBe(200);
    expect(response.body.result.opener).toContain("Northstar Commerce");
  });

  it("evaluates funnel logic and returns html preview", async () => {
    const response = await request(app).post("/api/funnels/evaluate").send({
      funnelId: "fnl_01",
      contactId: "ct_03"
    });

    expect(response.status).toBe(200);
    expect(response.body.evaluation.matched).toBe(true);
    expect(response.body.evaluation.htmlPreview).toContain("A cleaner operating layer");
  });

  it("accepts n8n webhook updates", async () => {
    const response = await request(app).post("/webhooks/n8n/campaign-updates").send({
      campaignId: "cmp_01",
      status: "running"
    });

    expect(response.status).toBe(200);
    expect(response.body.accepted).toBe(true);
  });
});
