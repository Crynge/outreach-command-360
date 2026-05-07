import { z } from "zod";

export type Team = {
  id: string;
  name: string;
  productName: string;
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
  funnelId: string;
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

export type IntegrationCategory = "crm" | "delivery" | "automation" | "ai" | "enrichment" | "warehouse";
export type IntegrationStatus = "connected" | "degraded" | "planned";

export type Integration = {
  id: string;
  name: string;
  category: IntegrationCategory;
  status: IntegrationStatus;
  syncMode: "realtime" | "hourly" | "batch";
  healthScore: number;
  throughput: string;
  useCase: string;
  owner: string;
};

export type Comparator = "equals" | "contains" | "gte" | "lte" | "in";
export type ConditionField =
  | "companySize"
  | "intentSignal"
  | "lastEngagement"
  | "country"
  | "role"
  | "leadScore"
  | "recentEvent";

export type ConditionRule = {
  id: string;
  label: string;
  field: ConditionField;
  comparator: Comparator;
  value: string | number | string[];
};

export type ConditionGroup = {
  id: string;
  operator: "all" | "any" | "not";
  rules: ConditionRule[];
  groups?: ConditionGroup[];
};

export type FunnelStepType = "entry" | "email" | "wait" | "branch" | "crm" | "task" | "exit";

export type EmailSection = {
  eyebrow: string;
  headline: string;
  body: string;
  bullets: string[];
  cta: string;
};

export type FunnelStep = {
  id: string;
  name: string;
  type: FunnelStepType;
  waitHours?: number;
  subject?: string;
  previewText?: string;
  emailSection?: EmailSection;
  actionLabel?: string;
};

export type Funnel = {
  id: string;
  name: string;
  status: "live" | "testing" | "draft";
  targetPersona: string;
  description: string;
  logic: ConditionGroup;
  steps: FunnelStep[];
  integrations: string[];
  markets: string[];
};

export type FunnelEvaluation = {
  matched: boolean;
  summary: string;
  matchedRules: string[];
  recommendedPath: string[];
  htmlPreview: string;
  suppressionRisk: "low" | "medium" | "high";
};

export type ScaleLane = {
  lane: string;
  region: string;
  queue: string;
  concurrency: number;
  hourlyCapacity: number;
  integrations: string[];
  logic: string;
};

export const icebreakerSchema = z.object({
  opener: z.string().min(10).max(180),
  confidence: z.number().min(0).max(1),
  source: z.string().min(3)
});

export const funnelEvaluationSchema = z.object({
  matched: z.boolean(),
  summary: z.string().min(10),
  matchedRules: z.array(z.string()),
  recommendedPath: z.array(z.string()),
  htmlPreview: z.string().min(20),
  suppressionRisk: z.enum(["low", "medium", "high"])
});

export const seedTeam: Team = {
  id: "team_sameer",
  name: "Sameer Alam Growth Systems",
  productName: "AxiomReach Hyperflow",
  brandSignature: "Operator-grade outbound infrastructure for cross-border revenue teams.",
  regions: ["US", "UAE", "India", "UK", "Europe"]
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
    dailyLimit: 220,
    warmedVolume: 140,
    healthScore: 96,
    domainId: "dom_01",
    ipPool: "pool-west-a",
    bounceRate: 0.9
  },
  {
    id: "snd_02",
    mailbox: "growth.ops@sameer-growth.com",
    dailyLimit: 180,
    warmedVolume: 98,
    healthScore: 89,
    domainId: "dom_01",
    ipPool: "pool-west-b",
    bounceRate: 1.2
  },
  {
    id: "snd_03",
    mailbox: "global@pipeline.sameer-growth.com",
    dailyLimit: 150,
    warmedVolume: 70,
    healthScore: 77,
    domainId: "dom_02",
    ipPool: "pool-emea-a",
    bounceRate: 2.8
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

export const seedIntegrations: Integration[] = [
  {
    id: "int_01",
    name: "HubSpot",
    category: "crm",
    status: "connected",
    syncMode: "realtime",
    healthScore: 97,
    throughput: "18k contact syncs/day",
    useCase: "Contact owner sync and lifecycle stage updates",
    owner: "Revenue Ops"
  },
  {
    id: "int_02",
    name: "Salesforce",
    category: "crm",
    status: "connected",
    syncMode: "hourly",
    healthScore: 92,
    throughput: "11k lead writes/day",
    useCase: "Enterprise account orchestration",
    owner: "Enterprise GTM"
  },
  {
    id: "int_03",
    name: "Clay",
    category: "enrichment",
    status: "connected",
    syncMode: "batch",
    healthScore: 88,
    throughput: "9k enrichments/day",
    useCase: "ICP research, firmographics, and trigger enrichment",
    owner: "Research Ops"
  },
  {
    id: "int_04",
    name: "Apollo",
    category: "enrichment",
    status: "connected",
    syncMode: "hourly",
    healthScore: 85,
    throughput: "6k contacts/day",
    useCase: "Lead sourcing and contact refresh",
    owner: "Prospecting"
  },
  {
    id: "int_05",
    name: "OpenAI",
    category: "ai",
    status: "connected",
    syncMode: "realtime",
    healthScore: 99,
    throughput: "2.1k structured prompts/hour",
    useCase: "Icebreakers, copy variants, and logical funnel suggestions",
    owner: "AI Systems"
  },
  {
    id: "int_06",
    name: "n8n",
    category: "automation",
    status: "connected",
    syncMode: "realtime",
    healthScore: 94,
    throughput: "Webhook fanout in under 1.2s",
    useCase: "CRM sync, Slack alerts, and downstream orchestration",
    owner: "Automation Ops"
  },
  {
    id: "int_07",
    name: "SendGrid",
    category: "delivery",
    status: "connected",
    syncMode: "realtime",
    healthScore: 91,
    throughput: "42k sends/day across pools",
    useCase: "Transactional and low-latency outbound delivery",
    owner: "Email Infrastructure"
  },
  {
    id: "int_08",
    name: "Mailgun",
    category: "delivery",
    status: "degraded",
    syncMode: "realtime",
    healthScore: 73,
    throughput: "Fallback pool with complaint monitoring",
    useCase: "Overflow routing for lower-risk cohorts",
    owner: "Deliverability"
  },
  {
    id: "int_09",
    name: "BigQuery",
    category: "warehouse",
    status: "connected",
    syncMode: "batch",
    healthScore: 89,
    throughput: "Nightly analytics snapshots",
    useCase: "Attribution, cohort, and ROAS analytics",
    owner: "Data Team"
  },
  {
    id: "int_10",
    name: "Slack",
    category: "automation",
    status: "connected",
    syncMode: "realtime",
    healthScore: 98,
    throughput: "Operator alerting in under 3s",
    useCase: "Reply alerts, queue thresholds, and sender incidents",
    owner: "Ops Control"
  }
];

function htmlSection(
  eyebrow: string,
  headline: string,
  body: string,
  bullets: string[],
  cta: string
): EmailSection {
  return {
    eyebrow,
    headline,
    body,
    bullets,
    cta
  };
}

export const seedFunnels: Funnel[] = [
  {
    id: "fnl_01",
    name: "Founder Expansion Surge",
    status: "live",
    targetPersona: "Founders and VPs taking a product overseas",
    description: "Short founder-led branch for high-intent contacts entering new markets.",
    markets: ["North America", "Europe", "India"],
    integrations: ["HubSpot", "OpenAI", "n8n", "SendGrid"],
    logic: {
      id: "grp_01",
      operator: "all",
      rules: [
        {
          id: "rule_01",
          label: "Intent signal is at least 75",
          field: "intentSignal",
          comparator: "gte",
          value: 75
        }
      ],
      groups: [
        {
          id: "grp_01_any_role",
          operator: "any",
          rules: [
            {
              id: "rule_02",
              label: "Role mentions founder",
              field: "role",
              comparator: "contains",
              value: "Founder"
            },
            {
              id: "rule_03",
              label: "Role mentions VP",
              field: "role",
              comparator: "contains",
              value: "VP"
            },
            {
              id: "rule_04",
              label: "Role mentions director",
              field: "role",
              comparator: "contains",
              value: "Director"
            }
          ]
        }
      ]
    },
    steps: [
      { id: "stp_01", name: "Entry filter", type: "entry", actionLabel: "Score contact and attach market tags" },
      {
        id: "stp_02",
        name: "Email 1",
        type: "email",
        subject: "A tighter way to support your next market push",
        previewText: "AxiomReach Hyperflow gives your outbound team logic, scale, and deliverability guardrails.",
        emailSection: htmlSection(
          "Founder expansion",
          "A cleaner operating layer for overseas outbound",
          "You are already creating market momentum. We help outbound teams route that momentum into healthier domains, sharper personalization, and better follow-up logic.",
          ["AI icebreakers with structured confidence", "Domain and sender pacing per region", "CRM and automation sync for every stage shift"],
          "See the operating blueprint"
        )
      },
      { id: "stp_03", name: "Wait 28h", type: "wait", waitHours: 28 },
      { id: "stp_04", name: "Branch on click", type: "branch", actionLabel: "If clicked, push to CRM owner and send proof email" },
      {
        id: "stp_05",
        name: "Email 2",
        type: "email",
        subject: "The follow-up layer most outbound stacks skip",
        previewText: "Scoring and routing are only useful when the execution path stays logical.",
        emailSection: htmlSection(
          "Workflow escalation",
          "Follow-ups should react to intent, not calendar defaults",
          "Hyperflow branches by lead score, operator logic, and engagement state so your follow-ups stay relevant instead of repetitive.",
          ["Conditional waits and branch operators", "HTML email blocks rendered from funnel steps", "n8n hooks into CRM, Slack, and warehouse sinks"],
          "Review the funnel logic"
        )
      },
      { id: "stp_06", name: "Create owner task", type: "crm", actionLabel: "Create AE task with interaction summary" },
      { id: "stp_07", name: "Exit", type: "exit", actionLabel: "Exit after positive reply or manual suppression" }
    ]
  },
  {
    id: "fnl_02",
    name: "Distributor Reactivation Lattice",
    status: "testing",
    targetPersona: "Regional revenue leads reactivating channel or distributor networks",
    description: "Longer funnel with soft-commit language for MENA and APAC reactivation plays.",
    markets: ["MENA", "APAC"],
    integrations: ["Salesforce", "Apollo", "n8n", "Mailgun"],
    logic: {
      id: "grp_02",
      operator: "all",
      rules: [
        {
          id: "rule_05",
          label: "Company size is enterprise",
          field: "companySize",
          comparator: "equals",
          value: "enterprise"
        }
      ],
      groups: [
        {
          id: "grp_02_engagement",
          operator: "any",
          rules: [
            {
              id: "rule_06",
              label: "Last engagement was open",
              field: "lastEngagement",
              comparator: "equals",
              value: "open"
            },
            {
              id: "rule_07",
              label: "Last engagement was click",
              field: "lastEngagement",
              comparator: "equals",
              value: "click"
            }
          ]
        }
      ]
    },
    steps: [
      { id: "stp_08", name: "Entry filter", type: "entry", actionLabel: "Validate distributor fit and suppress stale records" },
      {
        id: "stp_09",
        name: "Email 1",
        type: "email",
        subject: "A lower-friction way to reopen dormant channel demand",
        previewText: "Use logic-driven reactivation instead of another generic partner blast.",
        emailSection: htmlSection(
          "Channel recovery",
          "Reactivation works better when the workflow reflects the account reality",
          "For distributor and partner cohorts, Hyperflow sequences soft-touch value proof, not just volume. It routes higher-risk pools into slower delivery lanes and escalates live signals to CRM immediately.",
          ["Regional message variants", "Complaint-sensitive sender pools", "Automated owner escalation on click clusters"],
          "Inspect the partner workflow"
        )
      },
      { id: "stp_10", name: "Wait 42h", type: "wait", waitHours: 42 },
      { id: "stp_11", name: "Assign regional rep", type: "task", actionLabel: "Notify regional lead in Slack and CRM" },
      { id: "stp_12", name: "Exit", type: "exit", actionLabel: "Stop on reply, unsubscribe, or complaint" }
    ]
  },
  {
    id: "fnl_03",
    name: "Storefront Expansion Hyperbranch",
    status: "draft",
    targetPersona: "Ecommerce operators expanding store footprint and retention programs",
    description: "Branch-heavy HTML funnel for operators juggling retention and cross-border market growth.",
    markets: ["North America", "UK", "UAE"],
    integrations: ["HubSpot", "Clay", "OpenAI", "BigQuery", "n8n"],
    logic: {
      id: "grp_03",
      operator: "all",
      rules: [
        {
          id: "rule_08",
          label: "Lead score is at least 70",
          field: "leadScore",
          comparator: "gte",
          value: 70
        }
      ],
      groups: [
        {
          id: "grp_03_storefront",
          operator: "any",
          rules: [
            {
              id: "rule_09",
              label: "Recent event references storefronts",
              field: "recentEvent",
              comparator: "contains",
              value: "storefront"
            },
            {
              id: "rule_10",
              label: "Recent event references expansion",
              field: "recentEvent",
              comparator: "contains",
              value: "expansion"
            }
          ]
        }
      ]
    },
    steps: [
      { id: "stp_13", name: "Entry filter", type: "entry", actionLabel: "Confirm scoring and operator approval" },
      {
        id: "stp_14",
        name: "Email 1",
        type: "email",
        subject: "Retention and cross-border growth should not live in different systems",
        previewText: "AxiomReach Hyperflow links deliverability, HTML funnel logic, and outbound execution in one command layer.",
        emailSection: htmlSection(
          "Ecommerce expansion",
          "Your next outbound funnel can behave more like software",
          "Hyperflow lets operators create branch logic, render branded HTML blocks, and push contact state across CRM, automation, and analytics without rebuilding the sequence manually each time.",
          ["Reusable HTML funnel sections", "Lead-score aware branch operators", "Warehouse feedback for future sequencing"],
          "Preview the funnel system"
        )
      },
      { id: "stp_15", name: "Wait 24h", type: "wait", waitHours: 24 },
      { id: "stp_16", name: "Branch on score delta", type: "branch", actionLabel: "Escalate to founder lane if score rises 8+ points" },
      { id: "stp_17", name: "Send CRM note", type: "crm", actionLabel: "Sync HTML block metadata to account record" },
      { id: "stp_18", name: "Exit", type: "exit", actionLabel: "Pause if no engagement after second branch" }
    ]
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
    contacts: 1800,
    funnelId: "fnl_01"
  },
  {
    id: "cmp_02",
    name: "Distributor reactivation sequence",
    objective: "Wake dormant channel partners in MENA with localized offers.",
    status: "scheduled",
    targetRegion: "MENA",
    dailyVolume: 180,
    positiveReplyRate: 6.2,
    contacts: 920,
    funnelId: "fnl_02"
  },
  {
    id: "cmp_03",
    name: "Founder-led outbound brand narrative",
    objective: "Promote Sameer-led strategic audits across enterprise ecommerce operators.",
    status: "draft",
    targetRegion: "Global",
    dailyVolume: 120,
    positiveReplyRate: 5.4,
    contacts: 640,
    funnelId: "fnl_03"
  }
];

export const seedAnalytics: AnalyticsPoint[] = [
  { day: "Mon", sent: 420, delivered: 409, opened: 242, clicked: 91, replied: 33 },
  { day: "Tue", sent: 430, delivered: 417, opened: 258, clicked: 105, replied: 37 },
  { day: "Wed", sent: 460, delivered: 451, opened: 276, clicked: 112, replied: 41 },
  { day: "Thu", sent: 500, delivered: 486, opened: 289, clicked: 118, replied: 44 },
  { day: "Fri", sent: 470, delivered: 455, opened: 264, clicked: 109, replied: 39 }
];

export const seedScaleLanes: ScaleLane[] = [
  {
    lane: "North America Alpha",
    region: "US + Canada",
    queue: "queue.na.alpha",
    concurrency: 12,
    hourlyCapacity: 880,
    integrations: ["HubSpot", "SendGrid", "OpenAI"],
    logic: "Primary lane for high-intent founder and VP cohorts."
  },
  {
    lane: "EMEA Recovery",
    region: "UAE + KSA + UK",
    queue: "queue.emea.recovery",
    concurrency: 8,
    hourlyCapacity: 560,
    integrations: ["Salesforce", "Mailgun", "n8n"],
    logic: "Complaint-sensitive routing for partner and distributor sequences."
  },
  {
    lane: "Expansion Research",
    region: "Global",
    queue: "queue.global.research",
    concurrency: 10,
    hourlyCapacity: 620,
    integrations: ["Clay", "Apollo", "BigQuery"],
    logic: "Research-first lane for enrichment, branch qualification, and warehouse feedback."
  }
];

function textValue(input: string | number | string[]): string {
  if (Array.isArray(input)) {
    return input.join(", ");
  }
  return String(input);
}

export function generateIcebreaker(contact: Contact): Icebreaker {
  const roleHook = contact.role.includes("Founder")
    ? "founder-led expansion"
    : `${contact.role.toLowerCase()} pipeline pressure`;
  const eventSnippet = contact.recentEvent.replace(/\.$/, "").slice(0, 68);

  return icebreakerSchema.parse({
    opener: `Saw ${contact.company} recently ${eventSnippet.toLowerCase()} - that often creates urgency around ${roleHook}.`,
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

export function evaluateRule(rule: ConditionRule, contact: Contact): boolean {
  const leadScore = scoreLead(contact).score;
  const valueMap: Record<ConditionField, string | number> = {
    companySize: contact.companySize,
    intentSignal: contact.intentSignal,
    lastEngagement: contact.lastEngagement,
    country: contact.country,
    role: contact.role,
    leadScore,
    recentEvent: contact.recentEvent
  };

  const actual = valueMap[rule.field];

  switch (rule.comparator) {
    case "equals":
      return actual === rule.value;
    case "contains":
      return String(actual).toLowerCase().includes(String(rule.value).toLowerCase());
    case "gte":
      return Number(actual) >= Number(rule.value);
    case "lte":
      return Number(actual) <= Number(rule.value);
    case "in":
      return Array.isArray(rule.value) && rule.value.map((item) => item.toLowerCase()).includes(String(actual).toLowerCase());
    default:
      return false;
  }
}

export function evaluateConditionGroup(
  group: ConditionGroup,
  contact: Contact
): { matched: boolean; matchedRules: string[] } {
  const directResults = group.rules.map((rule) => ({
    label: rule.label,
    matched: evaluateRule(rule, contact)
  }));
  const nestedResults = (group.groups ?? []).map((nested) => evaluateConditionGroup(nested, contact));

  const matchedRules = [
    ...directResults.filter((item) => item.matched).map((item) => item.label),
    ...nestedResults.flatMap((item) => item.matchedRules)
  ];

  const truthSet = [
    ...directResults.map((item) => item.matched),
    ...nestedResults.map((item) => item.matched)
  ];

  const aggregate =
    group.operator === "all"
      ? truthSet.every(Boolean)
      : group.operator === "any"
        ? truthSet.some(Boolean)
        : !truthSet.some(Boolean);

  return {
    matched: aggregate,
    matchedRules
  };
}

export function formatConditionGroup(group: ConditionGroup): string[] {
  const lines = group.rules.map((rule) => `${group.operator.toUpperCase()}: ${rule.label} (${rule.field} ${rule.comparator} ${textValue(rule.value)})`);

  for (const nested of group.groups ?? []) {
    lines.push(...formatConditionGroup(nested));
  }

  return lines;
}

export function renderHtmlEmail(funnel: Funnel, contact: Contact): string {
  const firstEmail = funnel.steps.find((step) => step.type === "email" && step.emailSection)?.emailSection;

  if (!firstEmail) {
    return "<div>No email preview available.</div>";
  }

  const icebreaker = generateIcebreaker(contact).opener;
  const leadScore = scoreLead(contact);

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#0f0c09;padding:32px;color:#f4ece5;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;margin:0 auto;border:1px solid rgba(255,255,255,0.08);background:#17120d;border-radius:28px;overflow:hidden;">
      <tr>
        <td style="padding:28px 32px 12px;color:#b88a5d;font-size:11px;letter-spacing:0.28em;text-transform:uppercase;">${firstEmail.eyebrow}</td>
      </tr>
      <tr>
        <td style="padding:0 32px 8px;font-size:34px;line-height:1.1;font-family:Georgia,serif;color:#f4ece5;">${firstEmail.headline}</td>
      </tr>
      <tr>
        <td style="padding:0 32px 12px;font-size:15px;line-height:1.8;color:#dbcfc2;">${icebreaker}</td>
      </tr>
      <tr>
        <td style="padding:0 32px 0;font-size:15px;line-height:1.8;color:#dbcfc2;">${firstEmail.body}</td>
      </tr>
      <tr>
        <td style="padding:18px 32px 0;">
          <ul style="margin:0;padding-left:18px;color:#f4ece5;line-height:1.8;">
            ${firstEmail.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 32px 0;">
          <div style="display:inline-block;padding:14px 22px;border-radius:999px;background:#ff8f5a;color:#1a120b;font-weight:700;">${firstEmail.cta}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 32px 32px;color:#9f9286;font-size:12px;line-height:1.8;">
          Funnel: ${funnel.name}<br />
          Contact: ${contact.fullName}, ${contact.role} at ${contact.company}<br />
          Lead priority: ${leadScore.tier.toUpperCase()} (${leadScore.score})
        </td>
      </tr>
    </table>
  </div>`;
}

export function evaluateFunnel(funnel: Funnel, contact: Contact): FunnelEvaluation {
  const logic = evaluateConditionGroup(funnel.logic, contact);
  const leadScore = scoreLead(contact).score;
  const suppressionRisk =
    contact.lastEngagement === "reply"
      ? "low"
      : leadScore >= 70
        ? "medium"
        : "high";

  return funnelEvaluationSchema.parse({
    matched: logic.matched,
    summary: logic.matched
      ? `${contact.fullName} qualifies for ${funnel.name} and should enter the active branch path.`
      : `${contact.fullName} does not satisfy the active logic gates for ${funnel.name}.`,
    matchedRules: logic.matchedRules,
    recommendedPath: funnel.steps.map((step) => step.name),
    htmlPreview: renderHtmlEmail(funnel, contact),
    suppressionRisk
  });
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
    integrations: seedIntegrations,
    funnels: seedFunnels,
    scaleTopology: seedScaleLanes,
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
