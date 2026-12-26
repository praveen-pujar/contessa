import { useState } from "react";
import { trackEvent } from "../lib/analytics";

interface ComparePageProps {
  onOpenWaitlist: (plan?: string) => void;
}

const RIVALS = [
  { id: "01", short: "Cursor", title: "CONTESSA COUNCIL VS. CURSOR (ANYSPHERE)", slug: "/compare/contessa-vs-cursor", headline: "Keep Your IDE. Keep Your Privacy. Never Lock Your Active Branch Again.", rows: [["Editor Requirement", "Forces migration to VS Code fork", "Zero lock-in (floats over any IDE)"], ["Branch Execution", "Composer locks your active branch", "Parallel isolated Timon Git Worktrees"], ["Verification Proof", "Raw text diff only", "tsc gate + Meta ACH + 14s .MP4 Video"], ["Enterprise Security", "Cloud vector indexing (CISO bans)", "AIRGAP_STRICT=1 (Local SQLite %APPDATA%)"], ["Token & Cost Guard", "Opaque usage throttling", "Caveman + Graphify + Context Mode (-90%)"]], why: "Cursor owns the text buffer, but holds your editor hostage during multi-file edits and sends proprietary code to cloud indexers. Contessa runs 35MB native Rust in your top bezel while your hands stay free in VS Code, IntelliJ, or Neovim." },
  { id: "02", short: "Claude Code 2.0", title: "CONTESSA COUNCIL VS. CLAUDE CODE 2.0 (ANTHROPIC)", slug: "/compare/contessa-vs-claude-code", headline: "Don't Run Terminal Agents Naked. Wrap Them in Worktrees & Video Proofs.", rows: [["Workspace Safety", "Edits working copy directly (risky)", "Physical Git Worktree isolation per pod"], ["Plan Review UX", "50-line terminal markdown walls", "Plannotator visual plan-striking drawer"], ["Visual & UI Awareness", "Terminal-blind (cannot see CSS/DOM)", "E.D.I.T.H. Playwright .MP4 video proof"], ["Token Burn Control", "Hits weekly API caps in hours", "Triple-Crown (-90-99%) + Spend-Cap Guard"], ["Memory Across Tasks", "Resets per terminal session", "JOCASTA 4-partition SQLite + coding_dna"]], why: "Contessa actually orchestrates Claude Code inside J.A.R.V.I.S.—fixing its fatal flaws: branch corruption, blind UI edits, and brutal token burn." },
  { id: "03", short: "OpenAI Skydive", title: "CONTESSA COUNCIL VS. OPENAI (SKYDIVE, VOYAGER & CODEX)", slug: "/compare/contessa-vs-openai-skydive", headline: "Stop Scraping Pixels. Execute on Bare-Metal ASTs & Git Worktrees.", rows: [["Execution Mechanism", "Screen-pixel vision & mouse clicks", "Bare-metal Tree-sitter AST & CLI tools"], ["Security & Secrets", "Screen capture leaks raw keys/chats", "Infisical Honey Tokens + Named Proxies"], ["OS Compatibility", "Skydive macOS-only on launch", "Native Windows 11 + macOS (15MB Rust)"], ["Reliability", "Breaks if window moves or UI shifts", "Deterministic compiler + mutant gates"], ["Pricing & Control", "Heavy vision token waste", "System-1 (\"Jev\") routing + local SQLite"]], why: "Engineers on Reddit called Skydive backwards because converting structured code into screen pixels wastes tokens and leaks credentials. Contessa operates directly on code and ASTs without watching your desktop screen." },
  { id: "04", short: "xAI Grok", title: "CONTESSA COUNCIL VS. XAI GROK (GROK 3 / GROK CODE)", slug: "/compare/contessa-vs-grok", headline: "Raw Inference Speed Means Nothing Without a Governed Engineering Cockpit.", rows: [["Engineering Workflow", "Chat prompt / raw API endpoint", "10-member workstation + Top-Bezel Notch"], ["Code Verification", "No compiler, mutant, or DOM gate", "tsc + Meta ACH + E.D.I.T.H. video proof"], ["Scope Discipline", "Often hallucinates bloated helpers", "Ponytail YAGNI filter (-50% code bloat)"], ["Enterprise CISO Fit", "Cloud-only, social-linked ecosystem", "AIRGAP_STRICT=1 air-gapped sovereignty"], ["Model Flexibility", "Locked to xAI Grok models", "Harness-agnostic (runs Grok, Claude, Qwen)"]], why: "Grok is a fast engine without a chassis. Contessa lets you plug Grok into T.A.D.A.S.H.I. or J.A.R.V.I.S. as a model adapter while enforcing zero-trust gates and Git worktree safety." },
  { id: "05", short: "CodeRabbit", title: "CONTESSA COUNCIL VS. CODERABBIT", slug: "/compare/contessa-vs-coderabbit", headline: "Zero GitHub Comment Spam. Prove It With Video Before Pushing.", rows: [["False-Positive Rate", "56.3% comment rejection (2026 study)", "<10% FPR (\"Prove-It-Or-Hide-It\" gate)"], ["Review Timing", "Post-push public GitHub PR spam", "Pre-push local isolation in worktrees"], ["Runtime Proof", "Text guesses (misses runtime bugs)", "Playwright .MP4 + Meta ACH fault mutants"], ["Notification Noise", "Floods Slack & GitHub threads", "Single-voice polite escalation ladder"], ["Pricing Predictability", "Complex usage & overage billing", "Flat $19 Pro / $39 Team / $0 Open Core"]], why: "A July 2026 arXiv study of 31,073 CodeRabbit comments showed 56.3% are rejected by developers as noise. Contessa hides every unproven critique and only surfaces verified fixes with video receipts." },
  { id: "06", short: "Greptile", title: "CONTESSA COUNCIL VS. GREPTILE", slug: "/compare/contessa-vs-greptile", headline: "Full-Repo Blast Radius Locally—With $0 Cloud Indexing Spend.", rows: [["Codebase Graph", "Cloud vector index ($1/review spikes)", "Graphify local Tree-sitter graph.json"], ["Latency", "Up to 4 minutes per large PR", "Instant local MCP query in milliseconds"], ["Code Validation", "Conceptual guesses (no UI proof)", "Compiler gate + Playwright video proof"], ["Data Privacy", "Full codebase uploaded to SaaS", "100% on-device SQLite (%APPDATA%)"], ["Scope", "PR review bot only", "Full build + QA + security + meeting hub"]], why: "Teams hate being charged $1 per review while waiting minutes for cloud graph traversals. Contessa maps 1-hop/2-hop callers locally at $0 cost with zero code leaving the machine." },
  { id: "07", short: "Devin", title: "CONTESSA COUNCIL VS. DEVIN (COGNITION AI)", slug: "/compare/contessa-vs-devin", headline: "Why Pay $500/Month for a Slow Cloud VM When You Can Command 10 Pods Locally?", rows: [["Price", "$500+/month minimum seat floor", "$0 Open Core / $19 Pro / $39 Team"], ["Execution Speed", "15-30 min remote cloud VM queues", "Instant local bare-metal Git Worktrees"], ["Code Quality / Rot", "Needs heavy babysitting to avoid rot", "Ponytail YAGNI + Meta ACH + Coding DNA"], ["Human Control", "Black-box remote execution", "Plannotator plan review before coding"], ["Security", "Remote cloud container environment", "Local-first air-gapped CISO compliance"]], why: "Devin charges enterprise prices for a slow black-box junior developer. Contessa runs instantly on your own machine at 1/25th the cost while keeping senior leads in command via pre-code plan annotation." },
  { id: "08", short: "OpenHands", title: "CONTESSA COUNCIL VS. OPENHANDS (ALL-HANDS AI)", slug: "/compare/contessa-vs-openhands", headline: "35MB Native Rust Beats 6GB Docker Bloat.", rows: [["Memory & Setup", "Heavy 6GB+ Docker container stack", "15MB Rust binary (~35MB RAM, zero Docker)"], ["Desktop Ergonomics", "Bulky browser dashboard tab", "Ambient Crest top-bezel desktop notch"], ["Loop Reliability", "Burns tokens in retry loops", "3-retry circuit breaker + Spend-Cap"], ["Visual QA", "Terminal stdout logs only", "Embedded 14s Playwright .MP4 proof deck"], ["Enterprise Readiness", "DIY self-hosted scripts", "Role-aware Repo X-Ray + SOC 2 ledger"]], why: "OpenHands is great for academic SWE-bench runs, but spinning up heavy Docker swarms destroys laptop battery and RAM. Contessa runs parallel worktree pods natively with negligible overhead." },
  { id: "09", short: "OpenBot & OpenMuse", title: "CONTESSA COUNCIL VS. OPENBOT & OPENMUSE (COPILOTKIT)", slug: "/compare/contessa-vs-openbot", headline: "No 6-Container Postgres/Docker Stack. Just One Native Executable.", rows: [["Infrastructure Bloat", "6 containers (Postgres, S3, Hono)", "Single Tauri v2 + SQLite native binary"], ["Command Safety", "Defaults to unchecked shell access", "OpenWorker Risk Matrix + Honey Tokens"], ["UI & Form Factor", "Browser chat interface", "Top-bezel Notch + Visi WebGL + OpenUI"], ["Code Isolation", "Shared filesystem", "Isolated Timon Git Worktrees per task"], ["Verification", "AG-UI cards without compiler proof", "Compiler-grounded + video proof cards"]], why: "Developers love CopilotKit's AG-UI cards—so we built them natively into our Notch Action Drawer without forcing teams to maintain a 6-container backend on Windows." },
  { id: "10", short: "DevSpace / Codespaces", title: "CONTESSA COUNCIL VS. DEVSPACE / CODESPACES / GITPOD", slug: "/compare/contessa-vs-devspace", headline: "Stop Paying Cloud VM Bills for Dev Environments. Isolate Locally.", rows: [["Core Purpose", "K8s / Cloud container provisioning", "Autonomous 10-agent execution & QA"], ["Isolation Method", "Heavy Kubernetes pods / cloud VMs", "Instant local Git Worktrees on SSD"], ["Monthly Infra Cost", "High AWS/GCP VM compute bills", "$0 compute overhead (runs on laptop)"], ["AI & Verification", "None built-in (BYO editor tools)", "Full coding, security, and video proofs"], ["Latency", "Network lag + container cold starts", "Sub-millisecond local bare-metal speed"]], why: "DevSpace spins up containers so developers don't clash environments. Contessa eliminates branch clashes natively on your laptop via Git Worktrees while actively building, testing, and proving code." },
  { id: "11", short: "Vorflux", title: "CONTESSA COUNCIL VS. VORFLUX", slug: "/compare/contessa-vs-vorflux", headline: "Video QA Is Only Half the Battle. Meet the Full Engineering Council.", rows: [["Scope", "Web UI Playwright QA testing only", "End-to-end build, backend, security & QA"], ["Execution", "Cloud browser farm", "Local headless Playwright in worktrees"], ["Code & AST Awareness", "Zero backend/code generation", "Graphify AST + Ponytail + tsc compiler"], ["Merge Integration", "Separate QA report link", "14s video inside Notch -> 1-click Merge"], ["CISO Privacy", "Streams staging URLs to cloud", "100% air-gapped local execution"]], why: "We love Vorflux's video proof concept—so we fused it directly with autonomous Git worktree coding, backend AST verification, and 1-click PR merging inside one top-bezel notch." },
  { id: "12", short: "Fireflies.ai", title: "CONTESSA COUNCIL VS. FIREFLIES.AI (FRED)", slug: "/compare/contessa-vs-fred", headline: "Zero Uninvited Meeting Bots. Local Audio Straight to Executable Tasks.", rows: [["Call Presence", "Awkward bot joins Zoom/Teams calls", "Zero-Bot local soundcard loopback tap"], ["Audio Privacy", "Uploads call recordings to SaaS", "100% local air-gapped transcription"], ["Technical Accuracy", "Hallucinates K8s/code acronyms", "Grounded in your Graphify repo symbols"], ["Action Output", "Generic text summaries & CRM notes", "Creates TASKS/TASK-xxx.md -> executes PR"], ["Cost", "Separate $19-$39/seat SaaS bill", "Included inside Contessa workstation"]], why: "Enterprise clients kick Fireflies bots out of confidential calls. V.I.S.I.O.N. listens quietly via local OS loopback, separates banter from specs, and feeds executable tickets straight to J.A.R.V.I.S." },
  { id: "13", short: "Town / AI Town", title: "CONTESSA COUNCIL VS. TOWN / AI TOWN (\"TOWNIE\")", slug: "/compare/contessa-vs-town", headline: "Built for Production Software—Not Generic Social Simulations or Inbox Toys.", rows: [["Primary Domain", "General assistant / social toy sim", "Mission-critical software engineering"], ["Codebase Isolation", "None", "Parallel Timon Git Worktrees"], ["Verification Rigor", "Conversational replies", "tsc + Meta ACH mutants + Playwright .MP4"], ["Memory Architecture", "Cloud assistant memory / flat logs", "Sharded SQLite + Rejection coding_dna"], ["Developer Ergonomics", "Web inbox / chat app", "35MB native desktop bezel notch"]], why: "Town automates general personal/office workflows; Contessa is engineered strictly for software teams shipping production code under compiler, mutant, and CISO scrutiny." },
  { id: "14", short: "Infinitary", title: "CONTESSA COUNCIL VS. INFINITARY (KUN CHEN)", slug: "/compare/contessa-vs-infinitary", headline: "Native 15MB Rust Notch vs. Heavy Experimental Electron Windows.", rows: [["Runtime Engine", "Heavy Electron (card open lag #78)", "Native Tauri v2 Rust (~15MB, ~35MB RAM)"], ["Windows Support", "Marked \"Experimental\" & unsigned", "Windows 11 + macOS first-class citizens"], ["UI Presence", "Full-screen dashboard (\"live in it\")", "Ambient top-bezel Crest Notch + Visi face"], ["Default Privacy", "Sends anonymous telemetry by default", "AIRGAP_STRICT=1 zero egress out of box"], ["Enterprise & Career", "Pure solo MIT tool (no RBAC/SOC 2)", "Team RBAC, V.I.S.I.O.N., & T.A.D.A.S.H.I."]], why: "Infinitary proved single-liaison orchestration works, but shipped as a bulky Electron app where Windows is experimental. Contessa delivers the same decision-card power at 10x lower RAM in your monitor bezel." },
  { id: "15", short: "OpenWorker", title: "CONTESSA COUNCIL VS. OPENWORKER (ANDREW NG)", slug: "/compare/contessa-vs-openworker", headline: "Cross-Platform Power With Real Git Worktrees & Video Receipts.", rows: [["OS Support", "macOS only (no Windows build yet)", "Native Windows 11 + macOS"], ["Local Data Encryption", "Key files unencrypted by default", "AES-256 SQLCipher + OS DPAPI/Keychain"], ["Coding Isolation", "Direct local filesystem access", "Isolated Git Worktrees + Honey Tokens"], ["Verification", "Text tool logs only", "Playwright .MP4 video + compiler gates"], ["Target User", "General SaaS task coworker", "Purpose-built engineering lead cockpit"]], why: "OpenWorker stops at macOS office workflows and lacks SQLCipher encryption or Git isolation. Contessa adds full-stack software verification, Windows support, and encrypted enterprise sovereignty." },
  { id: "16", short: "Block's Goose", title: "CONTESSA COUNCIL VS. BLOCK'S GOOSE", slug: "/compare/contessa-vs-goose", headline: "From CLI Tool-Calling to an Ambient Visual Command Center.", rows: [["Desktop Experience", "Standard detached window / CLI", "Bezel-docked Crest Notch + Visi WebGL"], ["Codebase Awareness", "Greps files dynamically (high tokens)", "Graphify AST + Context Mode (-90% tokens)"], ["Branch Protection", "Edits active workspace directly", "Parallel Timon Git Worktrees"], ["QA Verification", "Text terminal output", "E.D.I.T.H. video receipts + Verify DOM"], ["Recipe Support", "YAML Recipes", "Full YAML Recipe compatibility built-in"]], why: "Contessa supports Goose-style YAML recipes while wrapping them in physical Git worktree safety, 90% token compression, and a bezel-docked approval HUD." },
  { id: "17", short: "ByteDance Trae", title: "CONTESSA COUNCIL VS. BYTEDANCE TRAE", slug: "/compare/contessa-vs-trae", headline: "CISO-Safe Enterprise Sovereignty Without Editor Fork Lock-In.", rows: [["Corporate Trust", "Blocked by Western/FinTech CISOs", "AIRGAP_STRICT=1 local-first sovereignty"], ["IDE Lock-In", "Forces migration to VS Code fork", "Works above VS Code, JetBrains, Neovim"], ["Branch Safety", "SOLO mode modifies active branch", "Isolated worktrees prevent merge chaos"], ["Verification", "Standard IDE terminal runs", "Meta ACH mutants + Playwright .MP4 proof"], ["Model Choice", "Platform-controlled routing", "Bring-Your-Own-Key + Unsloth local models"]], why: "Free pricing doesn't pass a Fortune 500 security review. Contessa gives teams total air-gapped data sovereignty while letting every engineer keep their preferred IDE." },
  { id: "18", short: "Qodo", title: "CONTESSA COUNCIL VS. QODO (FORMERLY CODIUMAI)", slug: "/compare/contessa-vs-qodo", headline: "End-to-End Runtime Video Proofs Beat Brittle Mock Unit Tests.", rows: [["Core Focus", "Unit test gen & PR review comments", "Autonomous build, test, security & UI QA"], ["Test Quality", "Often creates brittle mock tests", "Meta ACH fault mutants + real DOM videos"], ["CI Pipeline Impact", "Slows down remote CI runners", "Runs pre-push locally inside worktrees"], ["Code Bloat Control", "Adds verbose test boilerplate", "Ponytail YAGNI filter (-50% bloat)"], ["Meeting/Career Stack", "None", "Includes V.I.S.I.O.N. + T.A.D.A.S.H.I."]], why: "Instead of generating hundreds of brittle mock tests that slow down CI, Contessa mutates diffs to prove tests actually catch bugs and records a 14s video of the real app working." },
  { id: "19", short: "Augment Code", title: "CONTESSA COUNCIL VS. AUGMENT CODE", slug: "/compare/contessa-vs-augment", headline: "Monorepo Context Without Sending Your IP to Proprietary Clouds.", rows: [["Indexing Privacy", "Cloud-hosted proprietary indexing", "Local Graphify Tree-sitter graph.json"], ["Pricing & Access", "Closed enterprise sales contracts", "Self-serve $0 Open Core -> $19/$39/$79"], ["Autonomous Execution", "Mostly autocomplete & chat", "Spawns parallel multi-pod Git worktrees"], ["Review & QA", "No visual Playwright receipts", "Embedded 14s .MP4 + SHA-256 badges"], ["Onboarding Discovery", "Passive code search", "Role-targeted Repo X-Ray & Roadmap Q&A"]], why: "Augment locks small-to-mid teams behind enterprise sales gates and cloud indexing. Contessa delivers local deterministic AST grounding on Day 1 for $0 to $79/seat." },
  { id: "20", short: "AgentHUD / QNotch", title: "CONTESSA COUNCIL VS. AGENTHUD / QNOTCH / CONSUMER NOTCHES", slug: "/compare/contessa-vs-agenthud", headline: "Not a Toy Monitoring Pill—An Enterprise-Governed Engineering Workstation.", rows: [["Core Capability", "Passive terminal/quota status pill", "Full 10-member multi-agent AI council"], ["Code Isolation", "None (monitors raw terminal)", "Isolated Timon Git Worktrees per pod"], ["CISO Compliance", "Zero audit trails or encryption", "SQLCipher + audit_ledger.jsonl + Honey"], ["Decision Action", "View logs or basic script stop", "Plannotator plan edits + .MP4 PR merge"], ["Enterprise Readiness", "Solo consumer utility", "Multi-tenant workspace shards + RBAC"]], why: "Consumer notches look slick on the surface but do zero heavy engineering underneath. Contessa pairs that exact Crest bezel elegance with an air-gapped, compiler-verified enterprise powerhouse." },
];

export function ComparePage({ onOpenWaitlist }: ComparePageProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ "01": true });

  const toggleCard = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
    trackEvent("compare_rival_viewed", { rivalId: id });
  };

  const jumpToRival = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: true }));
    const el = document.getElementById(`rival-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    trackEvent("compare_rival_viewed", { rivalId: id });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-12 pb-24">
      <section className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-fixed/60 border border-primary-fixed-dim/50 text-on-primary-fixed-variant text-[11px] font-semibold uppercase tracking-wider mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
          20-RIVAL M.U.S.E. PACK • GLOBAL COMPETITOR COMPARISON
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-on-surface mb-4">Compare Contessa</h1>
        <p className="text-base text-on-surface-variant max-w-2xl mx-auto">
          See how the 10-agent local-first engineering workstation stacks up against 20 leading AI coding tools, PR bots, and cloud sandboxes.
        </p>
      </section>

      <section className="bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant/40 rounded-xl p-6 mb-16 ambient-shadow">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">Jump to Comparison</span>
          <span className="text-xs font-medium text-on-surface-variant">20 Benchmarks</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
          {RIVALS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => jumpToRival(r.id)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-container-low hover:bg-primary-fixed/50 hover:text-on-primary-fixed-variant text-on-surface transition-colors text-xs font-medium border border-outline-variant/30 text-left"
            >
              <span className="text-primary font-semibold">{r.id}</span>
              <span className="truncate">{r.short}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="space-y-8">
        {RIVALS.map((r) => {
          const isOpen = !!expanded[r.id];
          return (
            <section key={r.id} id={`rival-${r.id}`} className="scroll-mt-24 bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-6 sm:p-8 ambient-shadow">
              <div
                onClick={() => toggleCard(r.id)}
                className="flex flex-wrap items-center justify-between gap-3 mb-4 cursor-pointer select-none"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-primary-fixed text-on-primary-fixed-variant text-[11px] font-semibold">
                    [{r.id}]
                  </span>
                  <h2 className="text-sm font-bold text-blue-600 tracking-wide">{r.title}</h2>
                </div>
                <div className="flex items-center gap-2.5 ml-auto">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant/40 text-xs text-on-surface-variant">
                    {r.slug}
                  </span>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-surface-container-low text-on-surface-variant">
                    <span className={`material-symbols-outlined transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
                      expand_more
                    </span>
                  </span>
                </div>
              </div>

              <h3 className="font-serif text-2xl md:text-3xl font-medium text-on-surface">{r.headline}</h3>

              {isOpen && (
                <div className="mt-6">
                  <div className="overflow-x-auto rounded-lg border border-outline-variant/40 mb-6">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-surface-container-low border-b border-outline-variant/40">
                          <th className="py-3 px-4 text-xs font-medium text-on-surface-variant uppercase tracking-wider w-1/4">Dimension</th>
                          <th className="py-3 px-4 text-xs font-medium text-on-surface-variant uppercase tracking-wider w-3/8">Competitor</th>
                          <th className="py-3 px-4 text-xs font-medium text-primary uppercase tracking-wider w-3/8">Contessa Council</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant/30">
                        {r.rows.map(([dim, comp, contessa]) => (
                          <tr key={dim} className="hover:bg-surface-container-low/60 transition-colors">
                            <td className="py-3.5 px-4 text-sm font-medium text-on-surface">{dim}</td>
                            <td className="py-3.5 px-4 text-sm text-on-surface-variant">{comp}</td>
                            <td className="py-3.5 px-4 text-sm text-on-surface font-medium">{contessa}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="bg-surface-container-low border border-outline-variant/40 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="material-symbols-outlined text-primary text-lg">lightbulb</span>
                        <span className="text-sm font-semibold text-on-surface">Why Engineers Switch</span>
                      </div>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{r.why}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenWaitlist("Pro Workstation")}
                      className="shrink-0 px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-medium hover:bg-primary transition-colors"
                    >
                      Test Drive Contessa
                    </button>
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}