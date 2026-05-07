import {
  buildDashboardSnapshot,
  buildSenderRoutingPlan,
  evaluateFunnel,
  generateIcebreaker,
  scoreLead,
  seedCampaigns,
  seedContacts,
  seedDomains,
  seedFunnels,
  seedIntegrations,
  seedScaleLanes,
  seedSenders,
  type Campaign,
  type Contact,
  type Domain,
  type Funnel,
  type Integration
} from "@sameer/axiomreach-shared";

type VerificationRequest = {
  hostname: string;
};

type CampaignInput = {
  name: string;
  objective: string;
  targetRegion: string;
  dailyVolume: number;
  funnelId: string;
};

type FunnelEvaluationInput = {
  funnelId: string;
  contactId: string;
};

export class MemoryStore {
  private domains = [...seedDomains];
  private senders = [...seedSenders];
  private campaigns = [...seedCampaigns];
  private contacts = [...seedContacts];
  private integrations = [...seedIntegrations];
  private funnels = [...seedFunnels];
  private webhookLog: Array<Record<string, unknown>> = [];

  summary() {
    const base = buildDashboardSnapshot();

    return {
      ...base,
      domains: this.domains,
      senders: this.senders,
      campaigns: this.campaigns,
      integrations: this.integrations,
      funnels: this.funnels,
      scaleTopology: seedScaleLanes,
      contacts: this.contacts.map((contact) => ({
        ...contact,
        leadScore: scoreLead(contact),
        icebreaker: generateIcebreaker(contact)
      })),
      routing: buildSenderRoutingPlan(this.senders)
    };
  }

  listDomains() {
    return this.domains;
  }

  verifyDomain(input: VerificationRequest): Domain {
    const candidate = input.hostname.toLowerCase();
    const existing = this.domains.find((domain) => domain.hostname === candidate);

    if (existing) {
      existing.dmarc = true;
      existing.status = existing.reputationScore > 80 ? "healthy" : "warming";
      existing.reputationScore = Math.min(98, existing.reputationScore + 5);
      return existing;
    }

    const domain: Domain = {
      id: `dom_${this.domains.length + 1}`,
      hostname: candidate,
      reputationScore: 74,
      status: "warming",
      dkim: true,
      dmarc: false,
      spf: true,
      trackingDomain: `track.${candidate}`
    };
    this.domains.unshift(domain);
    return domain;
  }

  listCampaigns() {
    return this.campaigns;
  }

  createCampaign(input: CampaignInput): Campaign {
    const campaign: Campaign = {
      id: `cmp_${this.campaigns.length + 1}`,
      name: input.name,
      objective: input.objective,
      status: "draft",
      targetRegion: input.targetRegion,
      dailyVolume: input.dailyVolume,
      positiveReplyRate: 0,
      contacts: 0,
      funnelId: input.funnelId
    };
    this.campaigns.unshift(campaign);
    return campaign;
  }

  listSenders() {
    return this.senders;
  }

  senderRouting() {
    return buildSenderRoutingPlan(this.senders);
  }

  listContacts() {
    return this.contacts.map((contact) => ({
      ...contact,
      leadScore: scoreLead(contact)
    }));
  }

  generateContactIcebreaker(contactId: string) {
    const contact = this.contacts.find((entry) => entry.id === contactId) ?? this.contacts[0];
    return {
      contact,
      result: generateIcebreaker(contact)
    };
  }

  recalculateLead(contactId: string) {
    const contact = this.contacts.find((entry) => entry.id === contactId) ?? this.contacts[0];
    return {
      contact,
      leadScore: scoreLead(contact)
    };
  }

  listIntegrations() {
    return this.integrations;
  }

  testIntegration(integrationId: string): Integration {
    const integration = this.integrations.find((entry) => entry.id === integrationId) ?? this.integrations[0];
    integration.status = integration.healthScore > 78 ? "connected" : "degraded";
    integration.healthScore = Math.min(99, integration.healthScore + 1);
    return integration;
  }

  listFunnels() {
    return this.funnels;
  }

  getFunnel(funnelId: string): Funnel {
    return this.funnels.find((entry) => entry.id === funnelId) ?? this.funnels[0];
  }

  evaluateFunnelSelection(input: FunnelEvaluationInput) {
    const funnel = this.getFunnel(input.funnelId);
    const contact = this.contacts.find((entry) => entry.id === input.contactId) ?? this.contacts[0];

    return {
      funnel,
      contact,
      evaluation: evaluateFunnel(funnel, contact)
    };
  }

  scaleTopology() {
    return seedScaleLanes;
  }

  ingestWebhook(event: Record<string, unknown>) {
    this.webhookLog.unshift({
      receivedAt: new Date().toISOString(),
      ...event
    });
    return {
      accepted: true,
      queueDepth: this.webhookLog.length
    };
  }

  analyticsTimeline() {
    return buildDashboardSnapshot().analytics;
  }

  health() {
    return {
      status: "ok",
      queueDepth: 12,
      senderCoverage: this.senders.length,
      domainsHealthy: this.domains.filter((domain) => domain.status === "healthy").length,
      integrationsConnected: this.integrations.filter((integration) => integration.status === "connected").length
    };
  }
}

export const memoryStore = new MemoryStore();
