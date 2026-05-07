"use client";

import {
  evaluateFunnel,
  formatConditionGroup,
  type DashboardSnapshot
} from "@sameer/axiomreach-shared";
import {
  ArrowRight,
  Bot,
  Globe2,
  Mail,
  Network,
  ShieldCheck,
  Sparkles,
  Workflow
} from "lucide-react";
import { useMemo, useState } from "react";

export function ControlSurface({ snapshot }: { snapshot: DashboardSnapshot }) {
  const [selectedCampaignId, setSelectedCampaignId] = useState(snapshot.campaigns[0]?.id);
  const [selectedFunnelId, setSelectedFunnelId] = useState(snapshot.funnels[0]?.id);
  const [selectedContactId, setSelectedContactId] = useState(snapshot.contacts[0]?.id);

  const selectedCampaign = useMemo(
    () => snapshot.campaigns.find((campaign) => campaign.id === selectedCampaignId) ?? snapshot.campaigns[0],
    [selectedCampaignId, snapshot.campaigns]
  );

  const selectedFunnel = useMemo(
    () => snapshot.funnels.find((funnel) => funnel.id === selectedFunnelId) ?? snapshot.funnels[0],
    [selectedFunnelId, snapshot.funnels]
  );

  const selectedContact = useMemo(
    () => snapshot.contacts.find((contact) => contact.id === selectedContactId) ?? snapshot.contacts[0],
    [selectedContactId, snapshot.contacts]
  );

  const funnelEvaluation = useMemo(
    () => evaluateFunnel(selectedFunnel, selectedContact),
    [selectedFunnel, selectedContact]
  );

  const chartMax = Math.max(...snapshot.analytics.map((point) => point.sent));

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-6 py-8 md:px-10">
      <header className="panel relative overflow-hidden rounded-[32px] px-8 py-8 shadow-glow">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,143,90,0.18),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(179,136,87,0.18),transparent_28%)]" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-amber-200/80">
              Sameer Alam <span className="text-white/25">/</span> AxiomReach Hyperflow
            </div>
            <h1 className="font-[var(--font-display)] text-5xl leading-none text-fog md:text-7xl">
              Outbound software with logic, HTML funnels, and integration-aware scale.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
              Deliverability command, sender health, AI icebreakers, funnel logic operators, and global queue lanes in
              one operator-grade surface designed around Sameer&apos;s outbound systems.
            </p>
          </div>

          <div className="grid w-full max-w-lg grid-cols-2 gap-3">
            {[
              { label: "Delivery rate", value: `${snapshot.kpis.deliveryRate}%` },
              { label: "Reply rate", value: `${snapshot.kpis.replyRate}%` },
              { label: "Click rate", value: `${snapshot.kpis.clickRate}%` },
              { label: "Pipeline coverage", value: `${snapshot.kpis.pipelineCoverage}x` }
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-black/20 px-5 py-4">
                <div className="text-xs uppercase tracking-[0.24em] text-white/45">{item.label}</div>
                <div className="mt-2 text-2xl font-semibold text-white">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="panel rounded-[28px] p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.28em] text-bronze">Revenue cockpit</div>
              <h2 className="mt-2 font-[var(--font-display)] text-3xl">Campaign flight deck</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-soft">
                Pick a live or staged campaign to inspect pacing, objective, funnel attachment, and market posture.
              </p>
            </div>
            <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-emerald-200">
              {selectedCampaign.status}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {snapshot.campaigns.map((campaign) => (
              <button
                key={campaign.id}
                type="button"
                onClick={() => {
                  setSelectedCampaignId(campaign.id);
                  setSelectedFunnelId(campaign.funnelId);
                }}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  campaign.id === selectedCampaign.id
                    ? "border-bronze bg-bronze/20 text-white"
                    : "border-white/10 bg-white/5 text-white/70 hover:border-white/25"
                }`}
              >
                {campaign.name}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            <MetricCard label="Daily volume" value={selectedCampaign.dailyVolume.toString()} />
            <MetricCard label="Positive reply rate" value={`${selectedCampaign.positiveReplyRate}%`} />
            <MetricCard label="Target contacts" value={selectedCampaign.contacts.toString()} />
            <MetricCard label="Funnel ID" value={selectedCampaign.funnelId.toUpperCase()} />
          </div>

          <div className="mt-6 rounded-[24px] border border-white/10 bg-black/20 p-5">
            <div className="text-xs uppercase tracking-[0.22em] text-white/45">Objective</div>
            <div className="mt-3 text-lg leading-8 text-white/85">{selectedCampaign.objective}</div>
          </div>
        </div>

        <div className="panel rounded-[28px] p-6">
          <div className="flex items-center gap-3 text-bronze">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-xs uppercase tracking-[0.28em]">Deliverability command</span>
          </div>
          <div className="mt-5 space-y-4">
            {snapshot.domains.map((domain) => (
              <div key={domain.id} className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-base font-semibold text-white">{domain.hostname}</div>
                    <div className="mt-1 text-sm text-soft">{domain.trackingDomain}</div>
                  </div>
                  <StatusPill state={domain.status} />
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs uppercase tracking-[0.2em] text-white/45">
                  <HealthBox label="rep" value={`${domain.reputationScore}`} />
                  <HealthBox label="spf" value={domain.spf ? "yes" : "no"} />
                  <HealthBox label="dkim" value={domain.dkim ? "yes" : "no"} />
                  <HealthBox label="dmarc" value={domain.dmarc ? "yes" : "no"} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <div className="panel rounded-[28px] p-6">
          <div className="flex items-center gap-3 text-bronze">
            <Network className="h-5 w-5" />
            <span className="text-xs uppercase tracking-[0.28em]">Integration mesh</span>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {snapshot.integrations.map((integration) => (
              <div key={integration.id} className="rounded-[22px] border border-white/10 bg-black/20 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-medium text-white">{integration.name}</div>
                    <div className="mt-1 text-sm text-soft">{integration.useCase}</div>
                  </div>
                  <StatusPill state={integration.status} />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-white/45">
                  <span>{integration.category}</span>
                  <span>{integration.syncMode}</span>
                </div>
                <div className="mt-3 text-sm text-white/70">{integration.throughput}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.18em] text-amber-100/80">
                  Health {integration.healthScore} / Owner {integration.owner}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel rounded-[28px] p-6">
          <div className="flex items-center gap-3 text-bronze">
            <Globe2 className="h-5 w-5" />
            <span className="text-xs uppercase tracking-[0.28em]">Scale topology</span>
          </div>
          <div className="mt-6 space-y-4">
            {snapshot.scaleTopology.map((lane) => (
              <div key={lane.lane} className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-medium text-white">{lane.lane}</div>
                    <div className="mt-1 text-sm text-soft">
                      {lane.region} | {lane.queue}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-white">{lane.hourlyCapacity}/hr</div>
                    <div className="text-xs uppercase tracking-[0.18em] text-white/45">
                      concurrency {lane.concurrency}
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-white/75">{lane.logic}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {lane.integrations.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs uppercase tracking-[0.16em] text-white/65">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
        <div className="panel rounded-[28px] p-6">
          <div className="flex items-center gap-3 text-bronze">
            <Mail className="h-5 w-5" />
            <span className="text-xs uppercase tracking-[0.28em]">Sender rotation matrix</span>
          </div>
          <div className="mt-6 space-y-4">
            {snapshot.routing.map((route) => (
              <div key={route.senderId} className="rounded-[22px] border border-white/10 bg-black/20 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-medium text-white">{route.mailbox}</div>
                    <div className="mt-1 text-sm text-soft">Recommended slice {route.recommendedSlice}</div>
                  </div>
                  <StatusPill state={route.state} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel rounded-[28px] p-6">
          <div className="flex items-center gap-3 text-bronze">
            <Bot className="h-5 w-5" />
            <span className="text-xs uppercase tracking-[0.28em]">AI icebreaker lab</span>
          </div>
          <div className="mt-6 space-y-4">
            {snapshot.contacts.map((contact) => (
              <button
                key={contact.id}
                type="button"
                onClick={() => setSelectedContactId(contact.id)}
                className={`w-full rounded-[22px] border p-4 text-left ${
                  contact.id === selectedContact.id ? "border-bronze bg-bronze/10" : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <div className="text-sm uppercase tracking-[0.18em] text-white/45">
                  {contact.fullName} | {contact.company}
                </div>
                <div className="mt-3 text-sm leading-7 text-white/85">{contact.icebreaker.opener}</div>
                <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-soft">
                  <span>{contact.icebreaker.source}</span>
                  <span>{Math.round(contact.icebreaker.confidence * 100)}% confidence</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="panel rounded-[28px] p-6">
          <div className="flex items-center gap-3 text-bronze">
            <Sparkles className="h-5 w-5" />
            <span className="text-xs uppercase tracking-[0.28em]">Lead priority</span>
          </div>
          <div className="mt-6 space-y-4">
            {snapshot.contacts.map((contact) => (
              <div key={contact.id} className="rounded-[22px] border border-white/10 bg-black/20 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-white">{contact.role}</div>
                    <div className="mt-1 text-sm text-soft">{contact.company}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-white">{contact.leadScore.score}</div>
                    <StatusPill state={contact.leadScore.tier} />
                  </div>
                </div>
                <div className="mt-4 text-sm leading-6 text-white/70">{contact.recentEvent}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="panel rounded-[28px] p-6">
          <div className="flex items-center gap-3 text-bronze">
            <Workflow className="h-5 w-5" />
            <span className="text-xs uppercase tracking-[0.28em]">Funnel logic and HTML builder</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {snapshot.funnels.map((funnel) => (
              <button
                key={funnel.id}
                type="button"
                onClick={() => setSelectedFunnelId(funnel.id)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  funnel.id === selectedFunnel.id
                    ? "border-bronze bg-bronze/20 text-white"
                    : "border-white/10 bg-white/5 text-white/70 hover:border-white/25"
                }`}
              >
                {funnel.name}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
              <div className="text-xs uppercase tracking-[0.22em] text-white/45">Operator logic</div>
              <h3 className="mt-2 text-2xl font-semibold text-white">{selectedFunnel.name}</h3>
              <p className="mt-2 text-sm leading-7 text-white/70">{selectedFunnel.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedFunnel.markets.map((market) => (
                  <span key={market} className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs uppercase tracking-[0.16em] text-white/65">
                    {market}
                  </span>
                ))}
              </div>

              <div className="mt-5 space-y-3">
                {formatConditionGroup(selectedFunnel.logic).map((line) => (
                  <div key={line} className="rounded-2xl border border-white/10 bg-black/20 px-3 py-3 text-sm leading-6 text-white/75">
                    {line}
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-[20px] border border-white/10 bg-black/20 p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-white/45">Evaluation summary</div>
                <p className="mt-2 text-sm leading-7 text-white/80">{funnelEvaluation.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {funnelEvaluation.matchedRules.map((rule) => (
                    <span key={rule} className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">
                      {rule}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-black/20 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-white/45">HTML preview</div>
                  <div className="mt-2 text-lg font-semibold text-white">{selectedContact.fullName}</div>
                </div>
                <StatusPill state={funnelEvaluation.suppressionRisk} />
              </div>
              <div className="mt-4 max-h-[34rem] overflow-auto rounded-[20px] border border-white/10 bg-white">
                <div
                  dangerouslySetInnerHTML={{ __html: funnelEvaluation.htmlPreview }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="panel rounded-[28px] p-6">
          <div className="flex items-center gap-3 text-bronze">
            <Globe2 className="h-5 w-5" />
            <span className="text-xs uppercase tracking-[0.28em]">Performance telemetry</span>
          </div>
          <div className="mt-6">
            <div className="grid grid-cols-5 gap-3">
              {snapshot.analytics.map((point) => (
                <div key={point.day} className="rounded-[22px] border border-white/10 bg-black/20 p-3">
                  <div className="text-xs uppercase tracking-[0.18em] text-white/40">{point.day}</div>
                  <div className="mt-4 flex h-40 items-end gap-2">
                    <Bar height={point.sent / chartMax} color="from-bronze to-amber-100" label="sent" />
                    <Bar height={point.delivered / chartMax} color="from-emerald-400 to-emerald-100" label="del" />
                    <Bar height={point.replied / chartMax} color="from-rose-400 to-rose-200" label="rep" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {[
              "Inbound enrichment lands in structured AI prompts and returns JSON-safe openers.",
              "Funnel branches react to logical operators, lead score movement, and live engagement state.",
              "n8n webhooks broadcast campaign state and lead-score changes to CRM, Slack, and warehouse sinks.",
              "Scale lanes isolate higher-risk pools so regional expansion does not compromise healthier senders."
            ].map((item) => (
              <div key={item} className="flex gap-4 rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/20">
                  <ArrowRight className="h-4 w-4 text-amber-200" />
                </div>
                <p className="text-sm leading-7 text-white/80">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
      <div className="text-xs uppercase tracking-[0.24em] text-white/45">{label}</div>
      <div className="mt-3 text-3xl font-semibold text-white">{value}</div>
    </div>
  );
}

function StatusPill({ state }: { state: string }) {
  const tone =
    state === "healthy" || state === "scale" || state === "hot" || state === "connected" || state === "live" || state === "low"
      ? "border-emerald-300/25 bg-emerald-300/10 text-emerald-200"
      : state === "warming" || state === "steady" || state === "priority" || state === "testing" || state === "medium"
        ? "border-amber-300/25 bg-amber-300/10 text-amber-100"
        : "border-rose-300/25 bg-rose-300/10 text-rose-200";

  return <span className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] ${tone}`}>{state}</span>;
}

function HealthBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-2 py-3">
      <div>{value}</div>
      <div className="mt-1 text-[10px]">{label}</div>
    </div>
  );
}

function Bar({ height, color, label }: { height: number; color: string; label: string }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-end gap-2">
      <div className={`w-full rounded-t-full bg-gradient-to-t ${color}`} style={{ height: `${Math.max(18, height * 140)}px` }} />
      <div className="text-[10px] uppercase tracking-[0.18em] text-white/35">{label}</div>
    </div>
  );
}
