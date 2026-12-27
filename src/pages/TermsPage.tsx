import { useState, useEffect } from "react";

const SECTIONS = [
  { id: "section-1", icon: "terminal", label: "1. Workstation License Grant", title: "1. Workstation License Grant", paras: ["Subject to your compliance with these Terms and timely payment of applicable fees, Contessa AI grants you a non-exclusive, non-transferable, revocable license to install and execute the Contessa AI Engineering Workstation software on local hardware or dedicated cloud pods.", "Seat & Pod Allocation: Each individual seat license permits execution on up to three (3) personal development machines owned or controlled by the named engineer. Concurrent CI/CD or autonomous agent pods require dedicated pod licenses as specified in your subscription tier.", "You retain full ownership of all source code, architectural specifications, and artifacts produced within the Workstation. Contessa AI claims no intellectual property rights over your repositories or local execution outputs."] },
  { id: "section-2", icon: "key", label: "2. BYO-Brain & Model Providers", title: "2. BYO-Brain & Third-Party Model Providers", paras: ["Contessa operates on a Bring-Your-Own-Brain (BYO-Brain) architecture. You may connect your own API keys, local weights, or enterprise endpoints from third-party foundation model providers (including Anthropic, OpenAI, Google, or self-hosted vLLM/Ollama instances).", "User Responsibility: You are solely responsible for safeguarding your API credentials, managing token consumption limits, and complying with the acceptable use policies and terms of service of your chosen model providers. Contessa does not proxy, store, or log your raw model prompts or API keys on our servers."] },
  { id: "section-3", icon: "verified_user", label: "3. Cryptographic Verification", title: "3. Cryptographic Verification & Liability", paras: ["The Workstation generates deterministic Ed25519 cryptographic seals for agentic diffs, test runs, and human-in-the-loop approval gates. These seals provide a tamper-evident audit trail verifying that a specific human engineer reviewed and approved an execution state.", "Human-in-the-Loop Mandate: Cryptographic verification attests to provenance and approval state, not the absence of software defects. You remain responsible for reviewing all generated code, migrations, and infrastructure changes prior to production deployment. To the maximum extent permitted by law, Contessa AI's aggregate liability shall not exceed the fees paid by you in the twelve (12) months preceding any claim."] },
  { id: "section-4", icon: "payments", label: "4. Subscription & 50% PPP", title: "4. Subscription, Billing & 50% PPP Eligibility", paras: ["Subscriptions are billed monthly or annually in advance. You may cancel or adjust seat counts at any time; cancellations take effect at the end of the current billing cycle.", "50% Purchasing Power Parity (PPP) Program: Individual developers and small teams located in eligible regions qualify for an automatic 50% PPP discount on standard Workstation seats. PPP eligibility is verified at checkout via billing country and payment method origin."] },
  { id: "section-5", icon: "shield_lock", label: "5. Enterprise SLA & Air-Gapped", title: "5. Enterprise SLA & Air-Gapped Deployments", paras: ["Enterprise customers operating under a Master Services Agreement receive a 99.95% uptime Service Level Agreement (SLA) for Contessa-managed license verification and telemetry-free update registries.", "Air-Gapped Environments: Organizations requiring zero external network egress may deploy the Contessa Workstation using signed offline license bundles provisioned with hardware-bound or VPC-bound cryptographic certificates."] },
];

export function TermsPage() {
  const [activeId, setActiveId] = useState("section-1");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
      <section className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/60 text-on-primary-fixed-variant text-[11px] font-semibold mb-4">
          <span className="material-symbols-outlined text-[16px]">gavel</span>
          <span>Legal &amp; Licensing</span>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-on-surface mb-4">Terms of Service</h1>
        <p className="text-base text-on-surface-variant max-w-2xl mb-6">
          Clear, human-readable terms governing your use of the Contessa AI Engineering Workstation, local execution pods, and cryptographic verification infrastructure.
        </p>
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-on-surface-variant">
          <span className="inline-flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px] text-primary-container">calendar_today</span>
            Effective Date: January 1, 2027
          </span>
          <span className="text-outline-variant">•</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px] text-primary-container">verified</span>
            Version 2.4 (Airy Editorial)
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
          <div className="bg-surface-container-lowest/85 backdrop-blur-md border border-outline-variant/40 rounded-xl p-5 ambient-shadow">
            <h2 className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider mb-3">On this page</h2>
            <nav className="flex flex-col space-y-1">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                    activeId === s.id ? "text-primary font-semibold bg-primary-fixed/40" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                  }`}
                >
                  {s.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="bg-surface-container-low/80 border border-outline-variant/40 rounded-xl p-5">
            <p className="text-xs text-on-surface-variant mb-3">Need a signed Data Processing Addendum (DPA) or custom enterprise master agreement?</p>
            <a className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline" href="mailto:contessacouncil@gmail.com">
              <span>Contact Legal Team</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
          </div>
        </aside>

        <div className="lg:col-span-8 space-y-6">
          {SECTIONS.map((s) => (
            <article key={s.id} id={s.id} className="scroll-mt-28 bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant/40 rounded-xl p-6 sm:p-8 ambient-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary-fixed/50 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">{s.icon}</span>
                </div>
                <h2 className="font-serif text-2xl font-medium text-on-surface">{s.title}</h2>
              </div>
              <div className="space-y-4 text-sm text-on-surface-variant leading-relaxed">
                {s.paras.map((p) => <p key={p}>{p}</p>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}