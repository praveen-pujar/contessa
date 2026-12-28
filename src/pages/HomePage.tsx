import React, { useState } from "react";
import { LiveNotchDemoCard } from "../components/LiveNotchDemoCard";

interface HomePageProps {
  onOpenWaitlist: (plan?: string, email?: string) => void;
}

const POD_AGENTS = [
  { num: "01", role: "Orchestrator", name: "Contessa", desc: "Decomposes specs into parallel Git worktrees and coordinates pod handoffs." },
  { num: "02", role: "Worktree Director", name: "Iris", desc: "Maintains parallel local worktrees and synthesizes atomic multi-file rebases seamlessly." },
  { num: "03", role: "Verification", name: "Apollo", desc: "Runs headless Chromium sessions, records MP4 clips and signs cryptographic DOM proofs." },
  { num: "04", role: "Meeting Document Parser", name: "Midas", desc: "Synthesizes meeting transcripts and RFCs into typed system blueprints." },
  { num: "05", role: "Shared Vector Custodian", name: "Nova", desc: "Manages local vector memory, AST graphs, zero telemetry databases, and code graph indexes." },
  { num: "06", role: "Design System Guardian", name: "Aura", desc: "Audits CSS regressions, typography scale, ARIA roles, and micro-animations at sub-pixel levels." },
  { num: "07", role: "Self-Healing Diagnostic", name: "Atlas", desc: "Runs chaos testing drills and autonomously patches build breakage before PR issuance." },
  { num: "08", role: "Static Analysis & Guard", name: "Lyra", desc: "Profiles bundle sizes, query plans, and memory leaks automatically." },
  { num: "09", role: "Mutation Test Synthesizer", name: "Titan", desc: "Crafts adversarial property-based test suites and boundary fuzzers for 100% test coverage." },
  { num: "10", role: "Sandboxed Exploit Hunter", name: "Sol", desc: "Subjects changes to zero-day injection attacks, dependency poisoning scans, and privilege checks." },
];

const INITIAL_GATES = [
  { icon: "movie", title: "Require 1080p Video Proof", desc: "Block merge until Apollo signs trace", enabled: true },
  { icon: "fingerprint", title: "Biometric Mobile Sign-Off", desc: "FaceID / TouchID for production PRs", enabled: true },
  { icon: "security", title: "Zero-Secret Exfiltration Gate", desc: "Halt if .env or keys appear in diff", enabled: true },
  { icon: "database", title: "Database Migration Lock", desc: "Manual review for schema alterations", enabled: true },
];

const FAQS = [
  { q: "Does Contessa upload my source code to the cloud?", a: "No. All Git worktrees, Playwright video recordings, and Nova SQLite state remain strictly on your local workstation. If you use local Ollama or vLLM, zero bytes leave your machine." },
  { q: "How do Playwright video proofs work?", a: "When Apollo finishes running your test suite, it hashes the 1080p video artifact and test stdout, signing the bundle with your workstation's local key before notifying your desktop or team channel." },
  { q: "Which models can I connect via BYO-Brain?", a: "You can connect Claude, DeepSeek, GPT, Gemini, Mistral, Qwen via your own API keys, or run completely offline with local Ollama / vLLM weights." },
  { q: "How does the 10-agent pod avoid Git merge conflicts?", a: "Iris, the Worktree Director, isolates every task in its own parallel Git worktree and coordinates atomic multi-file rebases before any branch is queued for Apollo verification." },
  { q: "What is included in the 50% Emerging SMB & India PPP discount?", a: "Eligible teams and independent builders in qualifying regions receive 50% off Solo, Pro Workstation, and Studio Pod licensing with full access to the 10-agent pod, BYO-Brain routing, and video proofs." },
];

export function HomePage({ onOpenWaitlist }: HomePageProps) {
  const [mode, setMode] = useState<"solo" | "enterprise">("solo");
  const [gates, setGates] = useState(INITIAL_GATES);
  const [wave1Email, setWave1Email] = useState("");

  const toggleGate = (idx: number) => {
    setGates((prev) => prev.map((g, i) => (i === idx ? { ...g, enabled: !g.enabled } : g)));
  };

  const handleWave1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenWaitlist("Solo", wave1Email.trim());
  };

  return (
    <div>
      {/* Airy Editorial Hero */}
      <section className="relative min-h-[820px] flex items-center justify-center pt-28 pb-20 px-4 overflow-hidden" id="workstation">
        <div className="absolute inset-0 z-0">
          <img className="w-full h-full object-cover object-center opacity-90" src="/images/image_1.png" alt="Alpine sunrise" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/40 via-surface/65 to-surface" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <div className="flex justify-center">
            <div className="inline-flex items-center p-1 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-sm mb-6">
              <button
                type="button"
                onClick={() => setMode("solo")}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  mode === "solo" ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Solo builder
              </button>
              <button
                type="button"
                onClick={() => setMode("enterprise")}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  mode === "enterprise" ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Enterprise
              </button>
            </div>
          </div>

          <div className="max-w-3xl mx-auto text-center animate-fade-up relative">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest/85 backdrop-blur-md border border-outline-variant/40 shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" />
              <span className="text-[11px] font-semibold tracking-wider text-on-surface-variant uppercase">
                Local-First Autonomous Engineering Workstation
              </span>
            </div>

            {mode === "solo" ? (
              <>
                <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-on-surface mb-6 leading-tight">
                  The Autonomous AGI Pod That <em className="italic">Finishes Your Work</em> While You Step Away.
                </h1>
                <p className="text-base text-on-surface-variant max-w-2xl mx-auto mb-9 leading-relaxed">
                  A 10-agent engineering pod running natively on your machine. Bring your own frontier or local model, isolate every task in parallel Git worktrees, and review cryptographically verified 1080p Playwright video proofs.
                </p>
              </>
            ) : (
              <>
                <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-on-surface mb-6 leading-tight">
                  An Autonomous AGI Engineering Pod For Every Team, <em className="italic">Proving Work Before Review</em>.
                </h1>
                <p className="text-base text-on-surface-variant max-w-2xl mx-auto mb-9 leading-relaxed">
                  Eliminate repetitive engineering chores across 10–500 seat teams. A dedicated multi-agent pod handles routine bug fixes, dependency updates, and visual test proofs with 100% on-device SQLite privacy.
                </p>
                <div className="max-w-2xl mx-auto mb-9 bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200/80 shadow-sm px-5 py-3 text-xs leading-relaxed">
                  <span className="text-blue-600 font-semibold tracking-wide">CISO COMPLIANCE FRAMEWORK:</span>{" "}
                  <span className="text-slate-700">SOC 2 Type II &amp; ISO 27001 Aligned • DPDPA / GDPR Local Residency • Vanta &amp; Drata Evidence Ready • Zero Code Training</span>
                </div>
              </>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenWaitlist("Founder Mode")}
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-medium shadow-sm hover:bg-primary transition-all inline-flex items-center justify-center gap-2"
              >
                <span>Request Workstation Access</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
              <a
                href="#verification"
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant/60 text-on-surface text-sm font-medium hover:bg-surface-container-low transition-all inline-flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px] text-primary">play_circle</span>
                <span>See How It Works</span>
              </a>
            </div>

            {/* Contessa Mascot */}
            <img
              src="/images/contessa.png"
              alt="Contessa Mascot"
              className="hidden md:block absolute -right-12 lg:-right-24 top-12 w-32 h-32 lg:w-36 lg:h-36 object-contain mascot-editorial-glow pointer-events-none animate-float-slow bg-transparent"
            />
          </div>

          {/* Floating Glassmorphic UI Widgets */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="animate-float-slow bg-surface-container-lowest/85 backdrop-blur-md border border-outline-variant/40 rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[18px]">account_tree</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-on-surface">Iris Worktree Orchestrator</p>
                    <p className="text-xs text-on-surface-variant">3 isolated branches running in parallel</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-primary text-[11px] font-semibold">Active</span>
              </div>
              <div className="space-y-2 bg-surface-container-low/70 rounded-lg p-3 border border-outline-variant/30 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-on-surface font-medium">wt/oauth2-pkce-flow</span>
                  <span className="text-primary font-medium">Building &amp; Testing</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface font-medium">wt/stripe-webhook-retry</span>
                  <span className="text-on-surface-variant">Queued for Apollo</span>
                </div>
              </div>
            </div>

            <div className="animate-float-delayed bg-surface-container-lowest/85 backdrop-blur-md border border-outline-variant/40 rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-fixed">
                    <span className="material-symbols-outlined text-[18px]">verified</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-on-surface">Apollo Verification Seal</p>
                    <p className="text-xs text-on-surface-variant">PR #402 · Ed25519 Signed Proof</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-fixed text-[11px] font-semibold">14/14 Passed</span>
              </div>
              <div className="flex items-center justify-between bg-surface-container-low/70 rounded-lg p-3 border border-outline-variant/30 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[20px]">videocam</span>
                  <span className="text-on-surface">1080p Playwright trace recorded (01:24)</span>
                </div>
                <span className="text-[11px] font-semibold text-primary">Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LiveNotchDemoCard />

      {/* Native Runtimes & BYO-Brain */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 relative">
          <p className="text-[11px] font-semibold text-primary uppercase tracking-wider mb-2">Native Runtimes &amp; BYO-Brain</p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-on-surface mb-3">Runs where you work. Thinks with any model.</h2>
          <p className="text-sm text-on-surface-variant">Zero cloud lock-in. Execute locally on desktop hardware and route tasks across frontier APIs or local Ollama weights.</p>
          
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWNyZ31ZYuMeCo-cu65JScuyzqMzHwGMqebmV2_00eXOjjoGrZC4CL72XH7_jrYWYhLVOmMJOOQ3MnRV1phqsBPzAeS22JWS1PFRNg1gsHwhAw7PeQ9ofK1miDYSxuHsRsnrSjqlyqq2mZL3hxh5lElyBZbxeyL13YJaW2yLMR-9M7rl1vdlqHWAdUDWAwGPkJEgy10t0d7-ohnNZaPF85-_y8nDGuS6olHD31L59tivectj15qN4"
            alt="Contessa Raising Hand"
            className="hidden md:block absolute -right-12 lg:-right-24 top-0 w-28 h-28 lg:w-32 lg:h-32 object-contain mix-blend-multiply pointer-events-none animate-float-slow bg-transparent"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
          {[
            { icon: "desktop_windows", title: "Windows 11 (WSL2)", desc: "Native x64 & ARM64 runtime with WSL2 worktree isolation and GPU acceleration." },
            { icon: "laptop_mac", title: "macOS Apple Silicon", desc: "Native binary with unified memory optimization and Metal inference." },
            { icon: "dns", title: "Local Ollama / vLLM", desc: "100% air-gapped local execution with zero network egress." },
          ].map((item) => (
            <div key={item.title} className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-6 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary mb-4">
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <h3 className="text-lg font-semibold text-on-surface mb-1.5">{item.title}</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-6 md:p-8 shadow-sm max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg font-semibold text-on-surface">BYO-Brain Model Matrix</h3>
              <p className="text-xs text-on-surface-variant">Hot-swap reasoning, coding, and verification models per agent.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant/40 text-[11px] font-semibold text-on-surface-variant">
              <span className="material-symbols-outlined text-[14px] text-primary">key</span>
              Direct API Keys or Local Weights
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {["Claude", "DeepSeek", "GPT", "Gemini", "Mistral", "Qwen"].map((m) => (
              <span key={m} className="px-4 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-sm font-medium text-on-surface">{m}</span>
            ))}
            <span className="px-4 py-2 rounded-lg bg-primary-fixed border border-primary/20 text-sm font-medium text-primary">Local Ollama / vLLM</span>
          </div>
        </div>
      </section>

      {/* The Verification Spine */}
      <section className="py-20 px-4 max-w-6xl mx-auto" id="verification">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-2.5 shadow-sm">
              <img className="w-full h-auto rounded-lg object-cover" src="/images/image_2.png" alt="Verification proof" />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-4 shadow-sm">
                <p className="text-[11px] font-semibold text-on-surface-variant uppercase mb-1">Nova Storage Fabric</p>
                <p className="font-serif text-2xl font-medium text-on-surface">14.2 MB RAM</p>
                <p className="text-xs text-on-surface-variant">Zero-copy local state footprint</p>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-4 shadow-sm">
                <p className="text-[11px] font-semibold text-on-surface-variant uppercase mb-1">Telemetry &amp; Exfiltration</p>
                <p className="font-serif text-2xl font-medium text-primary">0.00 B Cloud Telemetry</p>
                <p className="text-xs text-on-surface-variant">Air-gapped by default</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDucBhStjqq3hGHIiFrvDtzVenq6JK_VV9DioSR1PUgksmWNd89phJa4LF-jvWE5LEU6_BYwQPzB9zGrW42rdp6bVQ_qItNfh_H9kBCvlrl70STrA2c8xCcfDkEGNwkROAjppderIsk-KANlJG9uwRI54FOJLkjbzV3OcPTBrXMMeTrCIgSuR_rmBot4dCcORCZmqyEYUZX98ZARIapDF1VUJ9wYzHukqAg8WGhPspCEv55GDIcJhQ"
                alt="Contessa Thinking"
                className="w-24 h-24 object-contain mix-blend-multiply mb-2 animate-float-slow"
              />
              <p className="text-[11px] font-semibold text-primary uppercase tracking-wider mb-2">The Verification Spine</p>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-on-surface mb-3">Never trust a diff you haven't seen run.</h2>
              <p className="text-sm text-on-surface-variant">Every pull request generated by Contessa is executed end-to-end in a headless browser, recorded at 1080p, and sealed with an Ed25519 signature by Apollo.</p>
            </div>
            <div className="space-y-3.5">
              {[
                { t: "1. Isolated Git Worktree Execution", d: "Parallel branches never collide with your active working directory." },
                { t: "2. Headless Playwright Video Proof", d: "Full 1080p visual playback of every user flow and assertion." },
                { t: "3. Ed25519 Cryptographic Sealing", d: "Tamper-evident provenance binding code diff, test log, and video." },
                { t: "4. Nova Local Storage Fabric", d: "Deterministic local indexing with 0.00 B cloud telemetry." },
              ].map((step) => (
                <div key={step.t} className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-4 shadow-sm">
                  <h4 className="text-sm font-medium text-on-surface mb-1">{step.t}</h4>
                  <p className="text-xs text-on-surface-variant">{step.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The 10-Agent Contessa Pod */}
      <section className="py-20 px-4 max-w-6xl mx-auto" id="agents">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzFKl_XYLfNhrIRD5Bb98u-weF4UgXZ8Af8FxgSFdRpzVrrfFXrMf7MDMGuSwCcXOWDkLjmUQ4te5zgNq0YXFN-DdCBZPHhSiXuOSI9JSOiEOucXYvEV4LqWSCG47GSTjyjsSAsgy71PlfiWAyz0R33PkvfQPe9LMSQ6K6k7MXhkyd7m0CVUoUaPOtYrH_slxFRJBE1DQ8Vg0FKA9uYaDvdsJqA_hiWxtnG-cesPFHHQBFZeg0DT0"
            alt="Contessa Orchestrating"
            className="w-28 h-28 md:w-32 md:h-32 object-contain mix-blend-multiply mx-auto mb-3 animate-float-slow"
          />
          <p className="text-[11px] font-semibold text-primary uppercase tracking-wider mb-2">The 10-Agent Contessa Pod</p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-on-surface mb-3">Ten specialized minds. One cohesive pod.</h2>
          <p className="text-sm text-on-surface-variant">Each agent owns a distinct phase of the software lifecycle, collaborating autonomously inside your local workstation.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {POD_AGENTS.map((a) => (
            <div key={a.num} className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-5 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all">
              <span className="text-[11px] font-semibold text-primary">{a.num} · {a.role}</span>
              <h3 className="text-lg font-semibold text-on-surface mt-1 mb-1.5">{a.name}</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Multi-Device Decision & Approval */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-2.5 shadow-sm">
              <img className="w-full rounded-lg object-cover h-44" src="/images/image_3.png" alt="Desktop setup" />
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-2.5 shadow-sm">
              <img className="w-full rounded-lg object-cover h-44" src="/images/image_4.png" alt="Desktop card view" />
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-6 md:p-8 shadow-sm">
            <p className="text-[11px] font-semibold text-primary uppercase tracking-wider mb-2">Decision &amp; Approval</p>
            <h2 className="font-serif text-2xl font-medium text-on-surface mb-2">Interactive Policy Gates</h2>
            <p className="text-xs text-on-surface-variant mb-6">Configure exactly when Contessa pauses for human-in-the-loop approval across worktrees and verification gates.</p>
            <div className="space-y-3">
              {gates.map((g, i) => (
                <label key={g.title} className="flex items-center justify-between p-3.5 rounded-lg bg-surface-container-low/70 border border-outline-variant/40 cursor-pointer hover:bg-surface-container-low transition-colors">
                  <div>
                    <p className="text-sm font-medium text-on-surface">{g.title}</p>
                    <p className="text-xs text-on-surface-variant">{g.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={g.enabled}
                    onChange={() => toggleGate(i)}
                    className="h-5 w-5 rounded border-outline-variant text-primary-container focus:ring-primary-container"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Licensing & Wave 1 Waitlist */}
      <section className="py-20 px-4 max-w-6xl mx-auto" id="licensing">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0NV5YQSohcSR5dP0awVkTrc5EUEe6YVELILIDUm17WgvIA8G5PdVkLy2ekQUxz0VJXK60hk8YEmz3YAzH4XwbSEpDQwxi3TkmJS5AxsIgv6hwuU-UKVBnsaZJU60bGGnXluQOoC9HCZmGAF2sh2KeWnVP-9qS1wCpqom3ty4eu1a4kwcV3yaEahdu_HcBeGOLZoiJeek-6KUJi2xYtBVTZkSrZX_8dZ8zE_cS8h8kAwVNa17wwWo"
            alt="Contessa Greeting"
            className="w-24 h-24 md:w-28 md:h-28 object-contain mix-blend-multiply mx-auto mb-3 animate-float-slow"
          />
          <p className="text-[11px] font-semibold text-primary uppercase tracking-wider mb-2">Flat Workstation Licensing</p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-on-surface mb-3">Predictable licensing. Zero token markups.</h2>
          <p className="text-sm text-on-surface-variant">You own your hardware and your API keys. Pay a flat workstation fee for the Contessa pod runtime.</p>
        </div>

        <div className="bg-primary-fixed/60 border border-primary/20 rounded-xl p-4 md:p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">public</span>
            <p className="text-sm text-on-surface">
              <span className="font-semibold text-primary">50% Emerging SMB &amp; India PPP Discount</span> automatically applied at checkout for eligible regions and bootstrapped teams.
            </p>
          </div>
          <button type="button" onClick={() => onOpenWaitlist("Founder Mode")} className="text-sm font-medium text-primary hover:underline whitespace-nowrap">
            Claim PPP Eligibility →
          </button>
        </div>

        {/* Pricing Tiers (Matching Master Plan: Founder Mode, Pro Lead, Team Studio, Enterprise Sovereign) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {[
            { name: "Founder Mode", price: "$0", unit: "/forever", desc: "Free Open Core for solo builders & OSS contributors.", items: ["• Top-Bezel Contessa Notch HUD", "• Isolated Git Worktree engine", "• Local SQLite + BYO-API Keys"], cta: "Start Free", pop: false },
            { name: "Pro Lead", price: "$19", unit: "/mo", desc: "₹1,299/mo India PPP. For tech leads & fast transitioners.", items: ["• Everything in Founder Mode", "• Apollo 1080p Video Proof Decks", "• Plannotator Plan Interception", "• L6 Socratic Interview Drills"], cta: "Select Pro Lead", pop: true },
            { name: "Team Studio", price: "$39", unit: "/seat/mo", desc: "₹2,499/seat India PPP. For high-velocity product pods.", items: ["• Everything in Pro Lead", "• Shared Team Coding DNA Sync", "• Multi-Pod Worktree Review Deck", "• Midas Meeting Audio Triage"], cta: "Select Team Studio", pop: false },
            { name: "Enterprise Sovereign", price: "$79", unit: "/seat/mo", desc: "Annual contract for air-gapped & CISO-governed orgs.", items: ["• AIRGAP_STRICT=1 Zero Egress", "• Okta / SAML SSO & Manager RBAC", "• SOC 2 / Vanta Evidence Ledgers"], cta: "Contact Sales", pop: false },
          ].map((p) => (
            <div
              key={p.name}
              onClick={() => onOpenWaitlist(p.name)}
              className={`bg-surface-container-lowest rounded-xl p-6 flex flex-col justify-between cursor-pointer relative ${
                p.pop ? "border-2 border-primary-container shadow-md" : "border border-outline-variant/50 shadow-sm"
              }`}
            >
              {p.pop && (
                <span className="absolute -top-3 right-5 px-3 py-0.5 rounded-full bg-primary-container text-on-primary text-[11px] font-semibold">
                  Most Popular
                </span>
              )}
              <div>
                <h3 className="text-lg font-semibold text-on-surface">{p.name}</h3>
                <p className="font-serif text-3xl font-medium text-on-surface mt-3 mb-1">
                  {p.price}<span className="text-xs font-sans text-on-surface-variant">{p.unit}</span>
                </p>
                <p className="text-xs text-on-surface-variant mb-5">{p.desc}</p>
                <ul className="space-y-2 text-xs text-on-surface-variant mb-6">
                  {p.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
              <button
                type="button"
                className={`w-full py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  p.pop
                    ? "bg-primary-container text-on-primary hover:bg-primary"
                    : "bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low"
                }`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto mb-12" id="faq">
          <div className="text-center mb-10">
            <p className="text-[11px] font-semibold text-primary uppercase tracking-wider mb-2">Frequently Asked Questions</p>
            <div className="inline-flex items-center justify-center gap-4">
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-on-surface">Questions, answered.</h2>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZJuAba9DEy0Sc3wIzi8IREVY1FrnVxrh-4Ft463WdA9GgfXRtqi83PymRvSl7tUZuLmcrxqXhKyhkotQyr29GwTHRZxpmJxI7itNn3spXCiimDjlLGsYyF_lJVE56MXWxNJ-qd93jTzOA4LbuwcNnP8BAFmGxwSXliGY0aNccblsK6LGAAtzDgtD3czHSnDjlmeQbEm1YisidZaJ9NMlucBj7wGAbIJW-exueA2_B8ujjW6tb2VY"
                alt="Contessa Doubts"
                className="w-24 h-24 object-contain mix-blend-multiply shrink-0"
              />
            </div>
          </div>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group bg-surface-container-lowest border border-outline-variant/50 rounded-xl shadow-sm transition-colors hover:bg-surface-container-low/40">
                <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none select-none">
                  <span className="text-base font-semibold text-on-surface">{f.q}</span>
                  <span className="text-on-surface-variant text-xl leading-none font-normal transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="px-5 pb-5 text-sm text-on-surface-variant leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </div>

        <div className="px-4 max-w-4xl mx-auto text-center py-8">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-primary mt-8">Make room for autonomous execution.</h2>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-8 md:p-10 shadow-sm max-w-3xl mx-auto text-center relative overflow-hidden" id="waitlist">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTK6gCdEIBNVzvGC8yo7JgbSQ6ZolOX_btzk9mEmblR73eoj5rjifbZJU7xiLsjBqZ1QtmwEi8fVNcRCEqhZHoCMNtqm2NbHsaq0jF5Yeg7ovpgciC7fa-DfvilwgBVzCUnQ_pcijsU02UG5l-uYQ4tcZJi1MERGH_025EImDvoWYjSSDKVZ2qsYta7UPf220buoOyFs3v15Sm5BJyw7vcl_3OO7hyumznWTUsDxT23pa7Anjcecc"
            alt="Contessa Success"
            className="w-24 h-24 object-contain mix-blend-multiply mx-auto mb-4 relative z-10"
          />
          <p className="text-[11px] font-semibold text-primary uppercase tracking-wider mb-2">Wave 1 Access</p>
          <h3 className="font-serif text-2xl font-medium text-on-surface mb-2">Reserve your Contessa Workstation</h3>
          <p className="text-sm text-on-surface-variant mb-6">Wave 1 invites roll out weekly to engineering leads and solo builders.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={handleWave1Submit}>
            <input
              type="email"
              required
              value={wave1Email}
              onChange={(e) => setWave1Email(e.target.value)}
              placeholder="you@company.com"
              className="flex-1 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm text-on-surface px-4 py-2.5"
            />
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-medium hover:bg-primary transition-all whitespace-nowrap"
            >
              Join Waitlist
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}