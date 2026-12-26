import { useState } from "react";

const INITIAL_GATES = [
  { icon: "movie", title: "Require 1080p Video Proof", desc: "Block merge if Playwright visual trace is missing or incomplete.", checked: true },
  { icon: "fingerprint", title: "Biometric Mobile Sign-Off", desc: "Require TouchID / FaceID approval for production deployments.", checked: true },
  { icon: "security", title: "Zero-Secret Exfiltration Gate", desc: "Scan outbound network calls and diffs for leaked credentials or tokens.", checked: true },
  { icon: "database", title: "Database Migration Lock", desc: "Halt destructive schema changes until verified against staging snapshot.", checked: true },
];

export function VerificationPage() {
  const [gates, setGates] = useState(INITIAL_GATES);

  const toggleGate = (idx: number) => {
    setGates((prev) => prev.map((g, i) => (i === idx ? { ...g, checked: !g.checked } : g)));
  };

  const activeCount = gates.filter((g) => g.checked).length;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-14 pb-24">
      <section className="max-w-4xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/60 border border-primary/15 text-primary text-[11px] font-semibold mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse" />
          THE VERIFICATION SPINE
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-on-surface mb-6">
          Never trust a diff you haven't seen run.
        </h1>
        <p className="text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          Every autonomous agent patch in Contessa is executed in an isolated Git worktree, recorded at 1080p in headless Playwright, and cryptographically sealed with Ed25519 before it ever reaches your review queue.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
        {/* Pillar 1 */}
        <div className="lg:col-span-7 glass-card rounded-xl border border-outline-variant/60 p-6 sm:p-8 ambient-shadow flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="w-10 h-10 rounded-lg bg-primary-fixed/70 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">account_tree</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant text-[11px] font-semibold border border-outline-variant/50">
                01 · ISOLATION
              </span>
            </div>
            <h2 className="font-serif text-2xl font-medium text-on-surface mb-3">Isolated Git Worktree Execution</h2>
            <p className="text-sm text-on-surface-variant mb-6 max-w-xl">
              Zero collision with your active working directory. Contessa spins up an ephemeral, detached Git worktree for every agent run, mounting clean dependencies and environment variables in complete isolation.
            </p>
          </div>
          <div className="rounded-lg bg-surface-container-low border border-outline-variant/50 p-4 font-mono text-xs text-on-surface-variant space-y-2">
            <div className="flex items-center justify-between text-on-surface font-medium pb-2 border-b border-outline-variant/40">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-primary">terminal</span>
                /tmp/contessa-wt/pr-402-auth-flow
              </span>
              <span className="text-primary text-[11px] font-semibold">CLEAN WORKTREE</span>
            </div>
            <div className="flex items-center justify-between">
              <span>+ git worktree add --detach ../wt-402 HEAD</span>
              <span className="text-on-surface-variant/70">12ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span>+ playwright test --project=chromium --video=on</span>
              <span className="text-primary font-medium">14/14 passed</span>
            </div>
          </div>
        </div>

        {/* Receipt Card */}
        <div className="lg:col-span-5 bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-6 sm:p-8 ambient-shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
                <span className="text-xs text-on-surface font-semibold">Verification Receipt</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-primary text-[11px] font-semibold">14/14 Passed</span>
            </div>
            <div className="flex items-baseline justify-between mb-4 pb-4 border-b border-outline-variant/40">
              <div>
                <h3 className="font-serif text-2xl font-medium text-on-surface">PR #402</h3>
                <p className="text-xs text-on-surface-variant">feat(auth): passkey session refresh</p>
              </div>
              <div className="text-right">
                <span className="text-sm text-on-surface font-semibold">01:24</span>
                <p className="text-xs text-on-surface-variant">trace duration</p>
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden border border-outline-variant/50 mb-4 group">
              <img className="w-full h-36 object-cover" src="/images/image_2.png" alt="Playwright verification trace" />
              <div className="absolute inset-0 bg-on-surface/10 group-hover:bg-on-surface/20 transition-colors flex items-center justify-center">
                <button type="button" aria-label="Play 1080p trace" className="w-11 h-11 rounded-full bg-surface-container-lowest/95 text-primary flex items-center justify-center shadow-md hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[24px]">play_arrow</span>
                </button>
              </div>
              <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-on-surface/80 text-on-primary text-[11px] font-medium">1080p · 60fps</div>
            </div>
          </div>
          <div className="rounded-lg bg-surface-container-low p-3 border border-outline-variant/40 flex items-center justify-between">
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="material-symbols-outlined text-primary text-[18px] shrink-0">key</span>
              <span className="font-mono text-[11px] text-on-surface-variant truncate">ed25519:9f84c2a1...7b3e09d4</span>
            </div>
            <span className="text-[11px] font-semibold text-primary shrink-0 ml-2">SEALED</span>
          </div>
        </div>

        {/* Pillar 2 */}
        <div className="lg:col-span-6 glass-card rounded-xl border border-outline-variant/60 p-6 sm:p-8 ambient-shadow">
          <div className="flex items-center justify-between mb-5">
            <div className="w-10 h-10 rounded-lg bg-primary-fixed/70 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]">videocam</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant text-[11px] font-semibold border border-outline-variant/50">02 · VISUAL PROOF</span>
          </div>
          <h2 className="font-serif text-2xl font-medium text-on-surface mb-3">Headless Playwright 1080p Video Proof</h2>
          <p className="text-sm text-on-surface-variant mb-5">
            Full visual playback of every user flow and assertion. Inspect DOM mutations, network waterfalls, and console logs synchronized frame-by-frame with the 1080p recording.
          </p>
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-outline-variant/40">
            <div><p className="text-lg font-semibold text-on-surface">1080p</p><p className="text-xs text-on-surface-variant">Native capture</p></div>
            <div><p className="text-lg font-semibold text-on-surface">100%</p><p className="text-xs text-on-surface-variant">Flow coverage</p></div>
            <div><p className="text-lg font-semibold text-on-surface">0ms</p><p className="text-xs text-on-surface-variant">Flake tolerance</p></div>
          </div>
        </div>

        {/* Pillar 3 */}
        <div className="lg:col-span-6 glass-card rounded-xl border border-outline-variant/60 p-6 sm:p-8 ambient-shadow">
          <div className="flex items-center justify-between mb-5">
            <div className="w-10 h-10 rounded-lg bg-primary-fixed/70 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]">shield_lock</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant text-[11px] font-semibold border border-outline-variant/50">03 · PROVENANCE</span>
          </div>
          <h2 className="font-serif text-2xl font-medium text-on-surface mb-3">Ed25519 Cryptographic Sealing</h2>
          <p className="text-sm text-on-surface-variant mb-5">
            Tamper-evident provenance binding the exact Git diff, test execution log, and 1080p video artifact into a single hardware-backed Ed25519 signature.
          </p>
          <div className="flex flex-wrap gap-2 pt-4 border-t border-outline-variant/40">
            {["SHA-256 Diff Hash", "Test Log Digest", "Video Merkle Root"].map((b) => (
              <span key={b} className="px-3 py-1 rounded-lg bg-surface-container-low text-on-surface text-xs font-medium border border-outline-variant/40">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Pillar 4: Interactive Policy Gates */}
      <section className="glass-card rounded-xl border border-outline-variant/60 p-6 sm:p-10 ambient-shadow">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-outline-variant/40">
          <div>
            <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant text-[11px] font-semibold border border-outline-variant/50 inline-block mb-3">04 · ENFORCEMENT</span>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-on-surface">Interactive Policy Gates</h2>
            <p className="text-sm text-on-surface-variant mt-2 max-w-2xl">
              Configure deterministic merge gates for your repository. No agent pull request can be merged unless every active policy gate passes.
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-fixed/50 text-primary text-xs font-medium">
            <span className="material-symbols-outlined text-[18px]">policy</span>
            <span>{activeCount} of {gates.length} Gates Active</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gates.map((g, i) => (
            <label key={g.title} className="flex items-start justify-between gap-4 p-5 rounded-xl bg-surface-container-lowest border border-outline-variant/60 hover:border-primary/40 transition-colors cursor-pointer">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[20px]">{g.icon}</span>
                </div>
                <div>
                  <span className="text-sm text-on-surface font-semibold block">{g.title}</span>
                  <span className="text-xs text-on-surface-variant">{g.desc}</span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={g.checked}
                onChange={() => toggleGate(i)}
                className="mt-1 h-5 w-5 rounded border-outline-variant text-primary-container focus:ring-primary-container/30 cursor-pointer"
              />
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}