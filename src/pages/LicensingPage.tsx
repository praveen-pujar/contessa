import { useState } from "react";

interface LicensingPageProps {
  onOpenWaitlist: (plan?: string) => void;
}

const FAQS = [
  { q: "How do BYO-API keys work? Do you proxy or log my prompts?", a: "Your API keys (OpenAI, Anthropic, Google Gemini, Azure, or custom OpenAI-compatible endpoints) are stored locally in your OS keychain and transmitted directly from your workstation to the provider. Contessa never proxies your inference traffic, never logs your prompts, and charges 0% markup on tokens." },
  { q: "Can I run Contessa 100% offline with Ollama?", a: "Yes. Every Contessa license—including Solo—supports full offline execution with Ollama, llama.cpp, and local GGUF/MLX weights. License validation uses an offline-capable cryptographic lease that refreshes every 30 days, allowing uninterrupted air-gapped development." },
  { q: "How do seat transfers work on Studio Pod and Enterprise?", a: "Workspace admins can revoke and reassign seats instantaneously from the Contessa billing portal with zero downtime or support tickets. When a contractor rolls off or an engineer switches teams, their seat is immediately available for the next teammate." },
  { q: "How do I qualify for the 50% Emerging SMB & India PPP Discount?", a: "Teams and solo engineers with billing addresses and primary operations in India or qualifying emerging markets automatically receive the 50% PPP rate at checkout via Stripe regional verification. No lengthy application is required." },
];

export function LicensingPage({ onOpenWaitlist }: LicensingPageProps) {
  const [isPpp, setIsPpp] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const tiers = [
    { name: "Solo", seat: "1 Seat", std: "$29", ppp: "$14.50", unit: "/mo", desc: "For independent AI engineers, researchers, and solo builders.", note: "Billed monthly. Cancel anytime.", items: ["Full local & cloud workstation", "Unlimited BYO-API keys", "Offline Ollama & local GGUF", "Up to 3 concurrent agent runs"], cta: "Start Solo", pop: false },
    { name: "Pro Workstation", seat: "1 Seat", std: "$149", ppp: "$74.50", unit: "/mo", desc: "For staff engineers & architects shipping verified agentic systems.", note: "Includes deterministic replay & sandboxes.", items: ["Everything in Solo", "Unlimited concurrent agent runs", "Hardware-isolated micro-VM verification", "Time-travel trace & diff inspector"], cta: "Choose Pro Workstation", pop: true },
    { name: "Studio Pod", seat: "5–10 Seats", std: "$399–$699", ppp: "$199–$349", unit: "/mo", desc: "For product pods & AI startups collaborating on shared pipelines.", note: "Tiered by pod size (5 or 10 seats).", items: ["Everything in Pro Workstation", "Shared verification suites & evals", "Instant self-serve seat transfers", "Team prompt & agent registry"], cta: "Configure Studio Pod", pop: false },
    { name: "Enterprise", seat: "25+ Seats", std: "$49", ppp: "$49", unit: "/seat/mo", desc: "For organizations requiring air-gapped VPCs, SAML SSO, and SLAs.", note: "Annual volume agreement.", items: ["Everything in Studio Pod", "SAML 2.0 / OIDC & SCIM provisioning", "Self-hosted & air-gapped deployment", "Dedicated solutions architect & SLA"], cta: "Contact Sales", pop: false },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 pb-24">
      <section className="max-w-3xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/60 text-primary text-[11px] font-semibold mb-6 border border-primary/15">
          <span className="material-symbols-outlined text-[16px]">verified</span>
          <span>Flat Workstation Licensing</span>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-on-surface mb-5">Predictable licensing. Zero token markups.</h1>
        <p className="text-base text-on-surface-variant max-w-2xl mx-auto">
          Run Contessa with your own API keys or 100% offline via Ollama. Pay a flat, transparent rate for the engineering workstation—never a percentage tax on your model inference.
        </p>
      </section>

      <section className="max-w-6xl mx-auto mb-12">
        <div className="bg-surface-container-lowest/90 backdrop-blur-md border border-primary/20 rounded-xl p-6 sm:p-8 ambient-shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-1.5 bg-primary-container" />
          <div className="flex items-start gap-4 pl-2">
            <div className="w-11 h-11 rounded-lg bg-primary-fixed flex items-center justify-center text-primary shrink-0 mt-0.5">
              <span className="material-symbols-outlined text-[24px]">public</span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h2 className="text-lg font-semibold text-on-surface">50% Emerging SMB &amp; India PPP Discount</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-primary text-[11px] font-semibold">Verified Regional Pricing</span>
              </div>
              <p className="text-sm text-on-surface-variant max-w-2xl">
                Independent studios, early-stage teams, and engineering organizations headquartered in India or qualifying emerging markets receive an automatic 50% reduction across Solo, Pro Workstation, and Studio Pod plans.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsPpp(!isPpp)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all shrink-0 ${
              isPpp ? "border-primary-container bg-primary-fixed/40 text-primary" : "bg-surface-container-lowest border-outline-variant text-on-surface hover:bg-surface-container-low"
            }`}
          >
            <span className="material-symbols-outlined text-[18px] text-primary">calculate</span>
            <span>{isPpp ? "Showing 50% PPP Rates" : "Preview 50% PPP Rates"}</span>
          </button>
        </div>
      </section>

      <section className="max-w-6xl mx-auto mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {tiers.map((t) => (
            <div key={t.name} className={`bg-surface-container-lowest rounded-xl p-6 flex flex-col justify-between relative ${t.pop ? "border-2 border-primary-container ambient-shadow-lg" : "border border-outline-variant/70 ambient-shadow"}`}>
              {t.pop && <span className="absolute -top-3.5 left-6 px-3 py-1 rounded-full bg-primary-container text-on-primary text-[11px] font-semibold shadow-sm">Most Popular</span>}
              <div>
                <div className="flex items-center justify-between mb-3 mt-1">
                  <h3 className="text-lg font-semibold text-on-surface">{t.name}</h3>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${t.pop ? "text-primary bg-primary-fixed" : "text-on-surface-variant bg-surface-container-low"}`}>{t.seat}</span>
                </div>
                <p className="text-sm text-on-surface-variant mb-6 min-h-[40px]">{t.desc}</p>
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="font-serif text-3xl font-medium text-on-surface">{isPpp ? t.ppp : t.std}</span>
                    <span className="text-sm text-on-surface-variant">{t.unit}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1">{t.note}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {t.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-sm text-on-surface">
                      <span className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5">check_circle</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenWaitlist(t.name)}
                className={`w-full text-center py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
                  t.pop ? "bg-primary-container text-on-primary hover:bg-primary shadow-sm" : "border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
                }`}
              >
                {t.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl font-medium text-on-surface mb-2">Licensing FAQs</h2>
          <p className="text-base text-on-surface-variant">Clear answers on keys, offline execution, and seat portability.</p>
        </div>
        <div className="space-y-4">
          {FAQS.map((f, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={f.q} className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl ambient-shadow overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-surface-container-low/40 transition-colors"
                >
                  <span className="text-base font-semibold text-on-surface">{f.q}</span>
                  <span className={`material-symbols-outlined text-on-surface-variant transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>expand_more</span>
                </button>
                {isOpen && <div className="px-6 pb-6 text-sm text-on-surface-variant">{f.a}</div>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}