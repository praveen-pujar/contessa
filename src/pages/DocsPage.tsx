import { useState, useEffect } from "react";

const DOC_SECTIONS = [
  { id: "getting-started", icon: "rocket_launch", label: "Getting Started" },
  { id: "byo-brain", icon: "psychology", label: "BYO-Brain Config" },
  { id: "verification-spine", icon: "verified_user", label: "Verification Spine" },
  { id: "cli-reference", icon: "terminal", label: "CLI Reference" },
];

export function DocsPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string>("getting-started");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    DOC_SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const jumpToSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const copy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const yamlText = `brain:\n  primary_architect:\n    provider: anthropic\n    model: claude-3-5-sonnet-20241022\n    api_key: \${ANTHROPIC_API_KEY}\n\n  fast_refactor:\n    provider: ollama\n    endpoint: http://localhost:11434/v1\n    model: qwen2.5-coder:32b\n\n  reasoning_fallback:\n    provider: deepseek\n    model: deepseek-reasoner`;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12 pb-24">
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/60 text-primary text-[11px] font-semibold mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
          <span>v2.4.0 · Local-First Architecture</span>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-on-surface mb-4">Documentation &amp; Reference</h1>
        <p className="text-base text-on-surface-variant leading-relaxed">
          Everything you need to install the Contessa workstation, wire up your preferred reasoning models, and enforce deterministic Playwright verification proofs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-6">
          <div className="bg-surface-container-lowest/85 backdrop-blur-md rounded-xl border border-outline-variant/50 p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider mb-3">On This Page</div>
            <nav className="space-y-1">
              {DOC_SECTIONS.map((s) => {
                const isActive = activeId === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => jumpToSection(s.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left ${
                      isActive
                        ? "text-primary bg-primary-fixed/40 font-semibold"
                        : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">{s.icon}</span>
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="bg-surface-container-low/80 rounded-xl border border-outline-variant/40 p-5">
            <div className="flex items-center gap-2 text-base font-semibold text-on-surface mb-1.5">
              <span className="material-symbols-outlined text-primary text-[20px]">shield_lock</span>
              <span>Zero-Telemetry</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Contessa runs 100% locally on your hardware. No source code or prompts ever leave your pod unless routed to your configured API provider.
            </p>
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-12">
          <section id="getting-started" className="scroll-mt-24 space-y-6">
            <div className="border-b border-outline-variant/40 pb-4">
              <span className="text-[11px] font-semibold text-primary">01 / SETUP</span>
              <h2 className="font-serif text-3xl font-medium text-on-surface mt-1">Getting Started</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { id: "mac", icon: "laptop_mac", title: "macOS (Apple Silicon)", arch: "arm64", desc: "Install the signed universal binary via Homebrew or download the .dmg bundle directly.", cmd: "brew install contessa-ai/tap/contessa" },
                { id: "win", icon: "desktop_windows", title: "Windows 11 (WSL2)", arch: "x64", desc: "Install via WinGet. Automatically configures the local WSL2 container bridge.", cmd: "winget install ContessaAI.Workstation" },
              ].map((os) => (
                <div key={os.id} className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-primary">{os.icon}</span>
                      <h3 className="text-base font-semibold text-on-surface">{os.title}</h3>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant text-[11px] font-semibold">{os.arch}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant mb-4">{os.desc}</p>
                  <div className="relative bg-inverse-surface text-inverse-on-surface rounded-lg p-3.5 font-mono text-xs overflow-x-auto">
                    <code>{os.cmd}</code>
                    <button type="button" onClick={() => copy(os.id, os.cmd)} className="absolute right-2.5 top-2.5 p-1 rounded bg-white/10 hover:bg-white/20 text-white">
                      <span className="material-symbols-outlined text-[16px]">{copiedId === os.id ? "check" : "content_copy"}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-6 shadow-sm">
              <h3 className="text-base font-semibold text-on-surface mb-2">Initialize Your Local Pod</h3>
              <p className="text-sm text-on-surface-variant mb-4">
                Navigate to your repository root and initialize an isolated Contessa pod. This generates a <code className="px-1.5 py-0.5 rounded bg-surface-container font-mono text-xs">contessa.yaml</code> manifest and provisions the local SQLite state store.
              </p>
              <div className="relative bg-inverse-surface text-inverse-on-surface rounded-lg p-4 font-mono text-xs overflow-x-auto">
                <pre>{`cd your-project-repo\ncontessa init --pod local --verify-playwright`}</pre>
                <button type="button" onClick={() => copy("init", "cd your-project-repo\ncontessa init --pod local --verify-playwright")} className="absolute right-3 top-3 p-1.5 rounded bg-white/10 hover:bg-white/20 text-white">
                  <span className="material-symbols-outlined text-[16px]">{copiedId === "init" ? "check" : "content_copy"}</span>
                </button>
              </div>
            </div>
          </section>

          <section id="byo-brain" className="scroll-mt-24 space-y-6">
            <div className="border-b border-outline-variant/40 pb-4">
              <span className="text-[11px] font-semibold text-primary">02 / INTELLIGENCE</span>
              <h2 className="font-serif text-3xl font-medium text-on-surface mt-1">BYO-Brain Configuration</h2>
            </div>
            <p className="text-base text-on-surface-variant">
              Contessa is model-agnostic. Route planning, code generation, and verification tasks to frontier cloud APIs or local open-weights inference engines.
            </p>
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-medium text-on-surface-variant">contessa.yaml</span>
                <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed/60 text-primary text-[11px] font-semibold">Multi-Model Routing</span>
              </div>
              <div className="relative bg-inverse-surface text-inverse-on-surface rounded-lg p-4 font-mono text-xs overflow-x-auto leading-relaxed">
                <pre>{yamlText}</pre>
                <button type="button" onClick={() => copy("yaml", yamlText)} className="absolute right-3 top-3 p-1.5 rounded bg-white/10 hover:bg-white/20 text-white">
                  <span className="material-symbols-outlined text-[16px]">{copiedId === "yaml" ? "check" : "content_copy"}</span>
                </button>
              </div>
            </div>
          </section>

          <section id="verification-spine" className="scroll-mt-24 space-y-6">
            <div className="border-b border-outline-variant/40 pb-4">
              <span className="text-[11px] font-semibold text-primary">03 / DETERMINISM</span>
              <h2 className="font-serif text-3xl font-medium text-on-surface mt-1">Verification Spine &amp; Playwright Proofs</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-6 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined">videocam</span>
                </div>
                <h3 className="text-base font-semibold text-on-surface mb-2">1080p Headless Traces</h3>
                <p className="text-sm text-on-surface-variant mb-4">Every agentic UI or API mutation is automatically exercised in an isolated 1920×1080 headless Chromium context.</p>
                <div className="bg-surface-container-low rounded-lg p-3 font-mono text-xs text-on-surface">
                  viewport: &#123; width: 1920, height: 1080 &#125;<br />trace: "always"
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-6 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined">key</span>
                </div>
                <h3 className="text-base font-semibold text-on-surface mb-2">Ed25519 Cryptographic Proofs</h3>
                <p className="text-sm text-on-surface-variant mb-4">Passing verification runs are hashed and signed with your local Ed25519 keypair for pull requests.</p>
                <div className="bg-surface-container-low rounded-lg p-3 font-mono text-xs text-on-surface">
                  contessa keys generate --alg ed25519
                </div>
              </div>
            </div>
          </section>

          <section id="cli-reference" className="scroll-mt-24 space-y-6">
            <div className="border-b border-outline-variant/40 pb-4">
              <span className="text-[11px] font-semibold text-primary">04 / COMMANDS</span>
              <h2 className="font-serif text-3xl font-medium text-on-surface mt-1">CLI Reference</h2>
            </div>
            <div className="space-y-4">
              {[
                { name: "contessa init", tag: "Workspace Setup", desc: "Initializes a new Contessa pod in the current directory and binds local Ed25519 signing keys.", cmd: "contessa init [--pod local|docker] [--brain <provider>]" },
                { name: "contessa verify", tag: "Verification Spine", desc: "Executes the Playwright Verification Spine at 1080p and outputs a signed .contessa/proof.sig bundle.", cmd: "contessa verify [--suite e2e] [--sign] [--headless=true]" },
                { name: "contessa pod status", tag: "Diagnostics", desc: "Displays active agent workers, local Ollama/vLLM endpoint latency, and memory footprint.", cmd: "contessa pod status [--json] [--watch]" },
              ].map((c) => (
                <div key={c.name} className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <code className="font-mono text-lg font-semibold text-primary">{c.name}</code>
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant text-[11px] font-semibold">{c.tag}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant mb-3">{c.desc}</p>
                  <div className="bg-inverse-surface text-inverse-on-surface rounded-lg p-3.5 font-mono text-xs overflow-x-auto">
                    <code>{c.cmd}</code>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}