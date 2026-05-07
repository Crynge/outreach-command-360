import { Router } from "express";
import { z } from "zod";

import { memoryStore } from "../store/memory-store.js";

export const apiRouter = Router();
export const webhookRouter = Router();

const createCampaignSchema = z.object({
  name: z.string().min(4),
  objective: z.string().min(12),
  targetRegion: z.string().min(2),
  dailyVolume: z.number().int().positive().max(5000),
  funnelId: z.string().min(3)
});

const verifyDomainSchema = z.object({
  hostname: z.string().min(4)
});

const contactActionSchema = z.object({
  contactId: z.string().min(3)
});

const integrationTestSchema = z.object({
  integrationId: z.string().min(3)
});

const funnelEvaluationSchema = z.object({
  funnelId: z.string().min(3),
  contactId: z.string().min(3)
});

apiRouter.get("/health", (_request, response) => {
  response.json(memoryStore.health());
});

apiRouter.get("/dashboard/summary", (_request, response) => {
  response.json(memoryStore.summary());
});

apiRouter.get("/domains", (_request, response) => {
  response.json(memoryStore.listDomains());
});

apiRouter.post("/domains/verify", (request, response) => {
  const payload = verifyDomainSchema.parse(request.body);
  response.status(201).json(memoryStore.verifyDomain(payload));
});

apiRouter.get("/campaigns", (_request, response) => {
  response.json(memoryStore.listCampaigns());
});

apiRouter.post("/campaigns", (request, response) => {
  const payload = createCampaignSchema.parse(request.body);
  response.status(201).json(memoryStore.createCampaign(payload));
});

apiRouter.get("/senders/rotation", (_request, response) => {
  response.json(memoryStore.senderRouting());
});

apiRouter.get("/contacts", (_request, response) => {
  response.json(memoryStore.listContacts());
});

apiRouter.post("/icebreakers/generate", (request, response) => {
  const payload = contactActionSchema.parse(request.body);
  response.json(memoryStore.generateContactIcebreaker(payload.contactId));
});

apiRouter.post("/lead-score/recalculate", (request, response) => {
  const payload = contactActionSchema.parse(request.body);
  response.json(memoryStore.recalculateLead(payload.contactId));
});

apiRouter.get("/analytics/timeline", (_request, response) => {
  response.json(memoryStore.analyticsTimeline());
});

apiRouter.get("/integrations", (_request, response) => {
  response.json(memoryStore.listIntegrations());
});

apiRouter.post("/integrations/test", (request, response) => {
  const payload = integrationTestSchema.parse(request.body);
  response.json(memoryStore.testIntegration(payload.integrationId));
});

apiRouter.get("/funnels", (_request, response) => {
  response.json(memoryStore.listFunnels());
});

apiRouter.post("/funnels/evaluate", (request, response) => {
  const payload = funnelEvaluationSchema.parse(request.body);
  response.json(memoryStore.evaluateFunnelSelection(payload));
});

apiRouter.get("/scale/topology", (_request, response) => {
  response.json(memoryStore.scaleTopology());
});

webhookRouter.post("/n8n/campaign-updates", (request, response) => {
  response.json(memoryStore.ingestWebhook({ topic: "campaign-updates", payload: request.body }));
});

webhookRouter.post("/n8n/lead-score-changes", (request, response) => {
  response.json(memoryStore.ingestWebhook({ topic: "lead-score-changes", payload: request.body }));
});
