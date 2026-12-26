import { useState } from "react";

interface WorkstationPageProps {
  onOpenWaitlist: (plan?: string) => void;
}

const RUNTIMES = {
  windows: {
    badge: "WINDOWS 11 • WSL2 KERNEL BRIDGE",
    title: "Direct WSL2 & Hyper-V Isolation",
    desc: "Contessa runs a native Rust daemon inside your WSL2 distribution while rendering the editorial workstation at 120Hz via DirectComposition. Zero 9P filesystem bottlenecks—file watchers and AST indexers operate directly on ext4.",
    cards: [{ k: "ARCHITECTURES", v: "x86_64 & Snapdragon X" }, { k: "GPU OFFLOAD", v: "DirectML + CUDA 12.x" }],
    specTitle: "RUNTIME TELEMETRY",
    specTag: "ACTIVE",
    rows: [["IPC Transport", "AF_UNIX / vsock"], ["Filesystem", "Native ext4 + io_uring"], ["Enclave", "TPM 2.0 Key Sealing"], ["Cold Start", "110 ms"]],
  },
  macos: {
    badge: "APPLE SILICON • M1 / M2 / M3 / M4",
    title: "Unified Memory & Metal Acceleration",
    desc: "Engineered for Apple Silicon's unified memory architecture. Contessa shares zero-copy buffers between the Jocasta storage fabric and local Metal-accelerated LLMs, eliminating PCIe transfer overhead.",
    cards: [{ k: "MEMORY MODEL", v: "Zero-Copy Unified RAM" }, { k: "FILE EVENTS", v: "FSEvents + APFS Clones" }],
    specTitle: "APPLE SILICON SPEC",
    specTag: "METAL 3",
    rows: [["Compute", "MLX + Metal Shaders"], ["Snapshots", "APFS Copy-on-Write"], ["Keychain", "Secure Enclave"], ["Cold Start", "64 ms"]],
  },
  mobile: {
    badge: "iOS 18 & ANDROID 15 • P2P ENCRYPTED",
    title: "Encrypted Mobile Triage",
    desc: "Review autonomous agent diffs, inspect failing test traces, and approve PRs from anywhere. Your phone pairs directly with your workstation over an end-to-end encrypted WireGuard tunnel—no relay servers required.",
    cards: [{ k: "TRANSPORT", v: "Noise_IK P2P Tunnel" }, { k: "BIOMETRICS", v: "FaceID / StrongBox" }],
    specTitle: "MOBILE COMPANION",
    specTag: "E2EE",
    rows: [["Diff Rendering", "Syntax-Highlighted AST"], ["Payload Size", "Compressed Delta (<12 KB)"], ["Auth", "Hardware-Backed Ed25519"], ["Offline Queue", "Local SQLite"]],
  },
  watch: {
    badge: "WATCHOS & WEAROS • HAPTIC GATEWAY",
    title: "Smartwatch Haptic Approvals",
    desc: "When an autonomous agent hits a protected boundary—like a database migration or production deploy—Contessa sends a cryptographic sign-off request to your wrist with distinct haptic patterns for risk severity.",
    cards: [{ k: "SIGN-OFF", v: "Double-Tap / Crown" }, { k: "LATENCY", v: "< 180 ms BLE/Wi-Fi" }],
    specTitle: "HAPTIC PROTOCOL",
    specTag: "PAIRED",
    rows: [["Low Risk", "Single Soft Pulse"], ["Destructive", "Triple Sharp Detent"], ["Verification", "Signed Nonce Token"], ["Battery Impact", "< 0.8% / day"]],
  },
};

export function WorkstationPage({ onOpenWaitlist }: WorkstationPageProps) {
  const [runtime, setRuntime] = useState<keyof typeof RUNTIMES>("windows");
  const active = RUNTIMES[runtime];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 pb-24 space-y-24">
      <section className="max-w-4xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/60 border border-primary-fixed-dim/50 text-primary text-[11px] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
          <span>LOCAL-FIRST AUTONOMOUS ENGINEERING</span>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-on-surface">The Sovereign Engineering Workstation.</h1>
        <p className="text-base text-on-surface-variant max-w-2xl mx-auto">
          Built for engineers who refuse to surrender their codebase to remote sandboxes. Contessa executes natively on your silicon with deterministic verification, zero cloud telemetry, and full model sovereignty.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-3">
          {[
            { icon: "memory", label: "14.2 MB RAM Footprint" },
            { icon: "shield_lock", label: "0.00 B Cloud Telemetry" },
            { icon: "bolt", label: "Native Silicon Execution" },
          ].map((t) => (
            <div key={t.label} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/60 shadow-sm">
              <span className="material-symbols-outlined text-primary text-[18px]">{t.icon}</span>
              <span className="text-xs font-medium text-on-surface">{t.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant/50 pb-6">
          <div className="space-y-2">
            <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">CROSS-PLATFORM ARCHITECTURE</span>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-on-surface">Native Runtimes</h2>
          </div>
          <p className="text-sm text-on-surface-variant max-w-md">
            Select a target environment to inspect how Contessa binds directly to OS primitives, unified memory, and hardware enclaves.
          </p>
        </div>

        <div className="bg-surface-container-lowest/90 backdrop-blur-md rounded-xl border border-outline-variant/60 shadow-sm overflow-hidden">
          <div className="flex flex-wrap border-b border-outline-variant/50 bg-surface-container-low/60 p-2 gap-2" role="tablist">
            {[
              { id: "windows", icon: "desktop_windows", label: "Windows x64 / ARM64 (WSL2)" },
              { id: "macos", icon: "laptop_mac", label: "macOS Apple Silicon" },
              { id: "mobile", icon: "smartphone", label: "iOS / Android Triage" },
              { id: "watch", icon: "watch", label: "Smartwatch Haptics" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRuntime(tab.id as keyof typeof RUNTIMES)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  runtime === tab.id
                    ? "bg-surface-container-lowest text-primary shadow-sm border border-outline-variant/50"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest/60"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-primary-fixed/50 text-primary text-[11px] font-semibold">
                <span>{active.badge}</span>
              </div>
              <h3 className="font-serif text-2xl font-medium text-on-surface">{active.title}</h3>
              <p className="text-sm text-on-surface-variant">{active.desc}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {active.cards.map((c) => (
                  <div key={c.k} className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/40">
                    <div className="text-[11px] font-semibold text-on-surface-variant">{c.k}</div>
                    <div className="text-lg font-semibold text-on-surface mt-1">{c.v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface-container-low rounded-xl p-6 border border-outline-variant/50 text-xs space-y-3">
              <div className="flex items-center justify-between text-on-surface-variant border-b border-outline-variant/40 pb-2">
                <span className="font-semibold">{active.specTitle}</span>
                <span className="text-primary font-semibold">{active.specTag}</span>
              </div>
              {active.rows.map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <span className="text-on-surface-variant">{k}</span>
                  <span className="text-on-surface font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 shadow-sm p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-serif text-2xl font-medium text-on-surface mb-2">Ready to run Contessa locally?</h3>
          <p className="text-sm text-on-surface-variant">Reserve Wave 1 access for Windows 11 and macOS Apple Silicon.</p>
        </div>
        <button
          type="button"
          onClick={() => onOpenWaitlist("Solo")}
          className="px-6 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-medium hover:bg-primary transition-all"
        >
          Join Waitlist
        </button>
      </section>
    </div>
  );
}