import { useState } from "react";
import { Link } from "react-router-dom";

interface AgentsPageProps {
  onOpenWaitlist: (plan?: string) => void;
}

const STAGES = [
  { stage: "Stage 01", icon: "description", title: "Ingest & Plan", desc: "Midas parses specs into structured tasks; Contessa builds the dependency DAG.", flow: "04 Midas → 01 Contessa", highlight: false },
  { stage: "Stage 02", icon: "account_tree", title: "Isolate Trees", desc: "Iris provisions ephemeral git worktrees; Nova mounts shared vector context.", flow: "02 Iris + 05 Nova", highlight: false },
  { stage: "Stage 03", icon: "palette", title: "Guard & Lint", desc: "Aura enforces design tokens while Lyra runs static AST & type guards.", flow: "06 Aura + 08 Lyra", highlight: false },
  { stage: "Stage 04", icon: "biotech", title: "Stress & Heal", desc: "Titan mutates tests, Sol probes exploits, and Atlas auto-heals failures.", flow: "09 Titan · 10 Sol · 07 Atlas", highlight: false },
  { stage: "Stage 05", icon: "verified", title: "Verify & Merge", desc: "Apollo signs off on the verification bundle and fast-forwards the clean diff.", flow: "03 Apollo → Main Branch", highlight: true },
];

const AGENTS = [
  { id: "01", role: "ORCHESTRATOR", name: "Contessa", cat: "orchestration", icon: "hub", span2: true, badge: "Core Pod Lead", desc: "The central reasoning engine and task scheduler. Contessa decomposes high-level engineering objectives into a deterministic directed acyclic graph (DAG), assigns worktrees, and mediates all inter-agent handoffs.", meta: [["Primary Input", "Parsed PRDs & Repo AST"], ["Execution Mode", "Local DAG Scheduler"], ["Handoff Target", "02 Iris & 05 Nova"]], tags: ["DAG Planning", "Budget Guardrails", "Conflict Arbitration"] },
  { id: "02", role: "WORKTREE DIRECTOR", name: "Iris", cat: "orchestration", icon: "account_tree", desc: "Provisions isolated, lightweight git worktrees for every parallel agent task. Ensures zero file-lock collisions and clean, atomic branch rebasing.", handoff: "Isolated Branch", next: "→ 06 / 08" },
  { id: "03", role: "VERIFICATION", name: "Apollo", cat: "verification", icon: "verified", desc: "The final release gatekeeper. Aggregates test coverage, static analysis, and exploit-hunter reports into a signed, deterministic verification bundle.", handoff: "Signed Diff", next: "→ Main" },
  { id: "04", role: "MEETING DOCUMENT PARSER", name: "Midas", cat: "orchestration", icon: "description", desc: "Transforms unstructured meeting transcripts, RFCs, and design notes into typed acceptance criteria and edge-case constraints before a single line is written.", handoff: "Typed Spec", next: "→ 01 Contessa" },
  { id: "05", role: "SHARED VECTOR CUSTODIAN", name: "Nova", cat: "orchestration", icon: "memory", desc: "Maintains a local, encrypted semantic index of the entire codebase, dependency graph, and architectural decisions so every agent shares identical context.", handoff: "Context Slice", next: "→ All Agents" },
  { id: "06", role: "DESIGN SYSTEM GUARDIAN", name: "Aura", cat: "quality", icon: "palette", desc: "Audits UI components against your Tailwind tokens, spacing scale, and accessibility contrast ratios—blocking arbitrary hex values or broken responsive grids.", handoff: "UI Audit Pass", next: "→ 03 Apollo" },
  { id: "07", role: "SELF-HEALING DIAGNOSTIC", name: "Atlas", cat: "quality", icon: "healing", desc: "Captures stack traces, compiler errors, and flaky test outputs, isolating root causes and patching regressions inside the failing worktree automatically.", handoff: "Patched Diff", next: "→ 08 / 09" },
  { id: "08", role: "STATIC ANALYSIS & GUARD", name: "Lyra", cat: "quality", icon: "policy", desc: "Runs deterministic AST checks, strict type inference, and dead-code elimination across every modified file before dynamic tests even spin up.", handoff: "Clean AST", next: "→ 09 Titan" },
  { id: "09", role: "MUTATION TEST SYNTHESIZER", name: "Titan", cat: "verification", icon: "biotech", desc: "Deliberately injects subtle logic faults into your code to prove your test suite actually catches regressions—synthesizing new assertions wherever coverage is weak.", handoff: "Mutation Score", next: "→ 03 Apollo" },
  { id: "10", role: "SANDBOXED EXPLOIT HUNTER", name: "Sol", cat: "verification", icon: "shield", span2: true, tertiary: true, badge: "Zero-Trust Sandbox", desc: "Executes adversarial fuzzing, injection probes, and privilege-escalation checks inside an air-gapped local container. Any vulnerability is immediately routed to Atlas for patching before Apollo can sign off.", tags: ["OWASP Fuzzing", "Secret Scanning", "Container Isolation"], next: "→ 03 Apollo / 07 Atlas" },
];

export function AgentsPage({ onOpenWaitlist }: AgentsPageProps) {
  const [filter, setFilter] = useState("all");
  const visibleAgents = AGENTS.filter((a) => filter === "all" || a.cat === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 pb-24">
      <section className="max-w-4xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/60 text-primary text-[11px] font-semibold mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
          The 10-Agent Contessa Pod
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-on-surface mb-6">
          Ten specialized minds.<br />One cohesive pod.
        </h1>
        <p className="text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          Instead of one monolithic prompt trying to plan, code, test, and secure at once, Contessa runs ten deterministic, role-bound agents locally in parallel—each operating in its own isolated git worktree.
        </p>
      </section>

      {/* 5-Stage Pipeline */}
      <section className="mb-20">
        <div className="glass-card rounded-xl border border-outline-variant/60 p-6 sm:p-8 ambient-shadow">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">Zero-Conflict Architecture</span>
              <h2 className="font-serif text-2xl font-medium text-on-surface mt-1">Local Handoff &amp; Worktree Isolation</h2>
            </div>
            <p className="text-xs text-on-surface-variant max-w-md">
              Every task moves through a strict 5-stage local pipeline. Agents never touch the same working directory simultaneously, eliminating merge conflicts before they happen.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {STAGES.map((s) => (
              <div
                key={s.stage}
                className={`rounded-xl border p-4 flex flex-col justify-between ${
                  s.highlight ? "bg-primary-fixed/30 border-primary/25" : "bg-surface-container-lowest border-outline-variant/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded ${s.highlight ? "bg-primary-container text-on-primary" : "bg-surface-container-low text-on-surface-variant"}`}>
                      {s.stage}
                    </span>
                    <span className="material-symbols-outlined text-primary text-[20px]">{s.icon}</span>
                  </div>
                  <h3 className="text-base font-semibold text-on-surface mb-1">{s.title}</h3>
                  <p className="text-xs text-on-surface-variant">{s.desc}</p>
                </div>
                <div className={`mt-4 pt-3 border-t flex items-center gap-1.5 text-[11px] text-primary font-semibold ${s.highlight ? "border-primary/20" : "border-outline-variant/30"}`}>
                  {s.flow}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-medium text-on-surface">Meet the 10-Agent Pod</h2>
          <p className="text-sm text-on-surface-variant mt-1">Filter by responsibility domain to inspect each agent's capabilities and handoff triggers.</p>
        </div>
        <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-surface-container-low border border-outline-variant/50">
          {[
            { id: "all", label: "All (10)" },
            { id: "orchestration", label: "Orchestration" },
            { id: "quality", label: "Quality & Design" },
            { id: "verification", label: "Verification & Security" },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === btn.id ? "bg-surface-container-lowest text-on-surface shadow-sm" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </section>

      {/* Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleAgents.map((a) => (
          <article
            key={a.id}
            className={`bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-6 ${a.span2 ? "lg:col-span-2 sm:p-8" : ""} ambient-shadow flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    a.id === "01" ? "bg-primary-container text-on-primary" : a.tertiary ? "bg-tertiary-fixed text-tertiary" : "bg-primary-fixed text-primary"
                  }`}>
                    <span className="material-symbols-outlined text-[20px]">{a.icon}</span>
                  </div>
                  <div>
                    <span className={`text-[11px] font-semibold ${a.tertiary ? "text-tertiary" : "text-primary"}`}>{a.id} · {a.role}</span>
                    <h3 className="font-serif text-xl font-medium text-on-surface">{a.name}</h3>
                  </div>
                </div>
                {a.badge && (
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${a.tertiary ? "bg-tertiary-fixed/70 text-tertiary" : "bg-primary-fixed/60 text-primary"}`}>
                    {a.badge}
                  </span>
                )}
              </div>
              <p className="text-sm text-on-surface-variant mb-5">{a.desc}</p>
              {a.meta && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {a.meta.map(([k, v]) => (
                    <div key={k} className="p-3 rounded-lg bg-surface-container-low/70 border border-outline-variant/30">
                      <div className="text-[11px] font-semibold text-on-surface-variant mb-1">{k}</div>
                      <div className="text-xs text-on-surface font-medium">{v}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {a.tags ? (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-outline-variant/30">
                <div className="flex flex-wrap gap-2">
                  {a.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-lg bg-surface-container-low text-[11px] font-medium text-on-surface-variant">{t}</span>
                  ))}
                </div>
                {a.next && <span className="text-[11px] font-semibold text-primary">{a.next}</span>}
              </div>
            ) : (
              <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between text-[11px] font-semibold">
                <span className="text-on-surface-variant">Handoff: <strong className="text-on-surface">{a.handoff}</strong></span>
                <span className="text-primary">{a.next}</span>
              </div>
            )}
          </article>
        ))}
      </section>

      <section className="mt-20">
        <div className="glass-card rounded-xl border border-outline-variant/60 p-8 sm:p-12 text-center ambient-shadow">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-on-surface mb-3">Ready to run the full pod locally?</h2>
          <p className="text-base text-on-surface-variant max-w-xl mx-auto mb-8">
            Inspect how Apollo's cryptographic verification bundle signs off on every commit, or reserve your seat for the Workstation beta.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/verification" className="px-5 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-sm font-medium hover:bg-surface-container-low transition-colors">
              Explore Verification
            </Link>
            <button type="button" onClick={() => onOpenWaitlist("Solo")} className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-medium hover:bg-primary transition-all">
              Join Waitlist
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}