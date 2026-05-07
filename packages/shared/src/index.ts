import { z } from "zod";

export type Team = {
  id: string;
  name: string;
  brandSignature: string;
  regions: string[];
};

export type DomainStatus = "warming" | "healthy" | "at-risk";

export type Domain = {
  id: string;
  hostname: string;
  reputationScore: number;
  status: DomainStatus;
  dkim: boolean;
  dmarc: boolean;
  spf: boolean;
  trackingDomain: string;
};

export type SenderAccount = {
  id: string;
  mailbox: string;
  dailyLimit: number;
  warmedVolume: number;
  healthScore: number;
  domainId: string;
  ipPool: string;
  bounceRate: number;
};

export type Contact = {
  id: string;
  fullName: string;
  company: string;
  role: string;
  country: string;
  companySize: "startup" | "mid-market" | "enterprise";
  intentSignal: number;
  recentEvent: string;
  lastEngagement: "none" | "open" | "click" | "reply";
};

export type Campaign = {
  id: string;
  name: string;
  objective: string;
  status: "draft" | "scheduled" | "running";
  targetRegion: string;
  dailyVolume: number;
  positiveReplyRate: number;
  contacts: number;
};

export type AnalyticsPoint = {
  day: string;
  sent: number;
  delivered: number;
  opened: number;
  clicked: number;
  replied: number;
};

export type Icebreaker = {
  opener: string;
  confidence: number;
  source: string;
};

export type LeadScore = {
  score: number;
  tier: "monitor" | "priority" | "hot";
  reasons: string[];
};

export const icebreakerSchema = z.object({
  opener: z.string().min(10).max(180),
  confidence: z.number().min(0).max(1),
  source: z.string().min(3)
});

export const seedTeam: Team = {
  id: "team_sameer",
  name: "Sameer Alam Growth Systems",
  brandSignature: "Operator-grade outbound for cross-border revenue teams.",
  regions: ["US", "UAE", "India", "UK"]
};

export const seedDomains: Domain[] = [
  {
    id: "dom_01",
    hostname: "sameer-growth.com",
    reputationScore: 92,
    status: "healthy",
    dkim: true,
    dmarc: true,
    spf: true,
    trackingDomain: "track.sameer-growth.com"
  },
  {
    id: "dom_02",
    hostname: "pipeline.sameer-growth.com",
    reputationScore: 84,
    status: "warming",
    dkim: true,
    dmarc: true,
    spf: true,
    trackingDomain: "track.pipeline.sameer-growth.com"
  },
  {
    id: "dom_03",
    hostname: "intl.sameer-growth.com",
    reputationScore: 67,
    status: "at-risk",
    dkim: true,
    dmarc: false,
    spf: true,
    trackingDomain: "track.intl.sameer-growth.com"
  }
];

export const seedSenders: SenderAccount[] = [
  {
    id: "snd_01",
    mailbox: "sameer@sameer-growth.com",
    dailyLimit: 200,
    warmedVolume: 120,
    healthScore: 96,
    domainId: "dom_01",
    ipPool: "pool-west-a",
    bounceRate: 0.9
  },
  {
    id: "snd_02",
    mailbox: "growth.ops@sameer-growth.com",
    dailyLimit: 180,
    warmedVolume: 90,
    healthScore: 89,
    domainId: "dom_01",
    ipPool: "pool-west-b",
    bounceRate: 1.2
  },
  {
    id: "snd_03",
    mailbox: "global@pipeline.sameer-growth.com",
    dailyLimit: 140,
    warmedVolume: 60,
    healthScore: 77,
    domainId: "dom_02",
    ipPool: "pool-emea-a",
    bounceRate: 2.8
  }
];

export const seedCampaigns: Campaign[] = [
  {
    id: "cmp_01",
    name: "Cross-border SaaS pipeline sprint",
    objective: "Book ICP demo calls for AI operations agencies entering North America.",
    status: "running",
    targetRegion: "North America",
    dailyVolume: 340,
    positiveReplyRate: 8.7,
    contacts: 1800
  },
  {
    id: "cmp_02",
    name: "Distributor reactivation sequence",
    objective: "Wake dormant channel partners in MENA with localized offers.",
    status: "scheduled",
    targetRegion: "MENA",
    dailyVolume: 180,
    positiveReplyRate: 6.2,
    contacts: 920
  },
  {
    id: "cmp_03",
    name: "Founder-led outbound brand narrative",
    objective: "Promote Sameer-led strategic audits across enterprise ecommerce operators.",
    status: "draft",
    targetRegion: "Global",
    dailyVolume: 120,
    positiveReplyRate: 5.4,
    contacts: 640
  }
];

export const seedContacts: Contact[] = [
  {
    id: "ct_01",
    fullName: "Maya Chen",
    company: "Northstar Commerce",
    role: "VP Lifecycle",
    country: "United States",
    companySize: "mid-market",
    intentSignal: 83,
    recentEvent: "Launched a loyalty relaunch and opened new Canada storefronts.",
    lastEngagement: "click"
  },
  {
    id: "ct_02",
    fullName: "Adil Rahman",
    company: "Desert Freight Systems",
    role: "Regional Growth Director",
    country: "United Arab Emirates",
    companySize: "enterprise",
    intentSignal: 78,
    recentEvent: "Hiring channel sales managers across KSA and Bahrain.",
    lastEngagement: "open"
  },
  {
    id: "ct_03",
    fullName: "Priya Nair",
    company: "Mercury Learn",
    role: "Founder",
    country: "India",
    companySize: "startup",
    intentSignal: 90,
    recentEvent: "Raised a seed extension for international B2B expansion.",
    lastEngagement: "reply"
  }
];

export const seedAnalytics: AnalyticsPoint[] = [
  { day: "Mon", sent: 420, delivered: 409, opened: 242, clicked: 91, replied: 33 },
  { day: "Tue", sent: 430, delivered: 417, opened: 258, clicked: 105, replied: 37 },
  { day: "Wed", sent: 460, delivered: 451, opened: 276, clicked: 112, replied: 41 },
  { day: "Thu", sent: 500, delivered: 486, opened: 289, clicked: 118, replied: 44 },
  { day: "Fri", sent: 470, delivered: 455, opened: 264, clicked: 109, replied: 39 }
];

export function generateIcebreaker(contact: Contact): Icebreaker {
  const roleHook = contact.role.includes("Founder")
    ? "founder-led expansion"
    : `${contact.role.toLowerCase()} pipeline pressure`;
  const eventSnippet = contact.recentEvent.replace(/\.$/, "").slice(0, 68);

  return icebreakerSchema.parse({
    opener: `Saw ${contact.company} recently ${eventSnippet.toLowerCase()} — that often creates urgency around ${roleHook}.`,
    confidence: Math.min(0.98, 0.55 + contact.intentSignal / 200),
    source: `${contact.company} event signal`
  });
}

export function scoreLead(contact: Contact): LeadScore {
  const sizeWeight =
    contact.companySize === "enterprise" ? 30 : contact.companySize === "mid-market" ? 23 : 16;
  const roleWeight =
    /founder|vp|director/i.test(contact.role) ? 25 : /manager/i.test(contact.role) ? 18 : 10;
  const engagementWeight =
    contact.lastEngagement === "reply"
      ? 20
      : contact.lastEngagement === "click"
        ? 15
        : contact.lastEngagement === "open"
          ? 9
          : 2;
  const intentWeight = Math.round((contact.intentSignal / 100) * 25);
  const score = sizeWeight + roleWeight + engagementWeight + intentWeight;
  const tier = score >= 78 ? "hot" : score >= 56 ? "priority" : "monitor";

  return {
    score,
    tier,
    reasons: [
      `Company-size weight: ${sizeWeight}`,
      `Role relevance weight: ${roleWeight}`,
      `Engagement weight: ${engagementWeight}`,
      `Intent signal weight: ${intentWeight}`
    ]
  };
}

export function buildSenderRoutingPlan(senders: SenderAccount[]) {
  return [...senders]
    .map((sender) => {
      const normalizedCapacity = sender.warmedVolume / sender.dailyLimit;
      const score = sender.healthScore - sender.bounceRate * 6 + normalizedCapacity * 12;

      return {
        senderId: sender.id,
        mailbox: sender.mailbox,
        recommendedSlice: Math.max(0, Math.round(score)),
        state:
          sender.healthScore > 90 ? "scale" : sender.healthScore > 80 ? "steady" : "cooldown"
      };
    })
    .sort((left, right) => right.recommendedSlice - left.recommendedSlice);
}

export function buildDashboardSnapshot() {
  const totalSent = seedAnalytics.reduce((sum, point) => sum + point.sent, 0);
  const totalDelivered = seedAnalytics.reduce((sum, point) => sum + point.delivered, 0);
  const totalReplied = seedAnalytics.reduce((sum, point) => sum + point.replied, 0);
  const totalClicked = seedAnalytics.reduce((sum, point) => sum + point.clicked, 0);

  return {
    team: seedTeam,
    domains: seedDomains,
    senders: seedSenders,
    campaigns: seedCampaigns,
    contacts: seedContacts.map((contact) => ({
      ...contact,
      leadScore: scoreLead(contact),
      icebreaker: generateIcebreaker(contact)
    })),
    analytics: seedAnalytics,
    kpis: {
      deliveryRate: Number(((totalDelivered / totalSent) * 100).toFixed(1)),
      replyRate: Number(((totalReplied / totalDelivered) * 100).toFixed(1)),
      clickRate: Number(((totalClicked / totalDelivered) * 100).toFixed(1)),
      pipelineCoverage: 14.6
    },
    routing: buildSenderRoutingPlan(seedSenders)
  };
}

export type DashboardSnapshot = ReturnType<typeof buildDashboardSnapshot>;
