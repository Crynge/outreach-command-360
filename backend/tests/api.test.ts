import request from "supertest";
import { describe, expect, it } from "vitest";

import { createApp } from "../src/app.js";

const app = createApp();

describe("Outreach Command 360 API", () => {
  it("returns dashboard summary", async () => {
    const response = await request(app).get("/api/dashboard/summary");

    expect(response.status).toBe(200);
    expect(response.body.kpis.deliveryRate).toBeGreaterThan(90);
    expect(response.body.campaigns).toHaveLength(3);
  });

  it("creates campaigns", async () => {
    const response = await request(app).post("/api/campaigns").send({
      name: "New Enterprise Push",
      objective: "Open executive conversations in Europe with founder-led personalization.",
      targetRegion: "Europe",
      dailyVolume: 220
    });

    expect(response.status).toBe(201);
    expect(response.body.name).toBe("New Enterprise Push");
  });

  it("generates contact icebreakers", async () => {
    const response = await request(app).post("/api/icebreakers/generate").send({
      contactId: "ct_01"
    });

    expect(response.status).toBe(200);
    expect(response.body.result.opener).toContain("Northstar Commerce");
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
