export function PrivacyPage() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-24">
      <section className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/60 text-on-primary-fixed-variant text-[11px] font-semibold mb-6">
          <span className="material-symbols-outlined text-[16px]">verified_user</span>
          <span>Air-Gapped Architecture • Effective January 2027</span>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-on-surface mb-4">Privacy Policy</h1>
        <p className="text-base text-on-surface-variant max-w-2xl">
          Contessa is engineered from the ground up as a local-first, air-gapped AI workstation. Your source code, execution graphs, and credentials never touch our servers.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
        {[
          { label: "DEFAULT TELEMETRY", icon: "cloud_off", val: "0.00 B", desc: "Zero background analytics, crash dumps, or usage beacons leave your machine." },
          { label: "STORAGE FABRIC", icon: "database", val: "100% Local", desc: "Jocasta Storage Fabric persists all state in encrypted local SQLite volumes." },
          { label: "API CREDENTIALS", icon: "key", val: "OS Keychain", desc: "BYO-Brain keys route directly from your workstation to your chosen provider." },
        ].map((card) => (
          <div key={card.label} className="bg-surface-container-lowest/85 backdrop-blur-md border border-outline-variant/40 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-semibold text-on-surface-variant">{card.label}</span>
              <span className="material-symbols-outlined text-primary text-[20px]">{card.icon}</span>
            </div>
            <div className="font-serif text-3xl font-medium text-on-surface mb-1">{card.val}</div>
            <p className="text-xs text-on-surface-variant">{card.desc}</p>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-surface-container-lowest/85 backdrop-blur-md border border-outline-variant/40 rounded-xl p-6 shadow-sm">
          <h2 className="text-[11px] font-semibold text-on-surface-variant mb-4 uppercase tracking-wider">CONTENTS</h2>
          <nav className="flex flex-col gap-1.5 text-sm font-medium">
            <a className="px-3 py-2 rounded-lg text-on-surface hover:bg-surface-container-low transition-colors" href="#zero-telemetry">1. Zero Cloud Telemetry</a>
            <a className="px-3 py-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" href="#local-storage">2. Local-First Source Code &amp; SQLite</a>
            <a className="px-3 py-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" href="#byo-brain">3. BYO-Brain API Key Handling</a>
            <a className="px-3 py-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" href="#waitlist-licensing">4. Waitlist &amp; Licensing Data</a>
            <a className="px-3 py-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" href="#gdpr-residency">5. GDPR &amp; Enterprise Residency</a>
          </nav>
        </aside>

        <div className="lg:col-span-8 flex flex-col gap-6">
          {[
            { id: "zero-telemetry", icon: "shield_lock", title: "1. Zero Cloud Telemetry", paras: ["By default, the Contessa Workstation transmits 0.00 B of telemetry, diagnostic logs, or behavioral analytics to Contessa AI or any third-party observability vendor.", "The workstation binary operates deterministically offline. There are no hidden heartbeat pings, silent feature-flag polls, or automated crash-dump uploads."] },
            { id: "local-storage", icon: "database", title: "2. Local-First Source Code & SQLite Storage", paras: ["Your repositories, AST indices, verification proofs, and agent execution traces are managed exclusively by our embedded local-first SQLite engine running inside your workstation perimeter.", "Contessa never uploads, syncs, or mirrors your source code to cloud infrastructure. All vector embeddings and semantic graphs remain on your local NVMe or enterprise-mounted volume."] },
            { id: "byo-brain", icon: "key", title: "3. BYO-Brain API Key Handling", paras: ["Contessa supports a Bring-Your-Own-Brain (BYO-Brain) architecture. API keys are stored exclusively in your operating system's native keychain (macOS Keychain, Windows Credential Manager, or Linux Secret Service).", "Prompts and context payloads route directly from your workstation to your chosen model provider. When paired with local weights, zero network egress occurs."] },
            { id: "waitlist-licensing", icon: "receipt_long", title: "4. Waitlist & Licensing Data", paras: ["Waitlist inquiries collect your email and optional organization name solely for release invitations.", "Offline air-gapped licenses validate locally via signed Ed25519 certificates without calling home."] },
            { id: "gdpr-residency", icon: "public", title: "5. GDPR & Enterprise Data Residency", paras: ["Because Contessa does not ingest or store customer codebases, your engineering data inherently satisfies strict regional data residency mandates (including EU GDPR, HIPAA, and ITAR/FedRAMP air-gapped boundaries).", "You retain full rights under GDPR and CCPA to access, export, or delete contact metadata via contessacouncil@gmail.com."] },
          ].map((sec) => (
            <article key={sec.id} id={sec.id} className="bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-8 shadow-sm scroll-mt-28">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary-fixed/50 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">{sec.icon}</span>
                </div>
                <h2 className="font-serif text-2xl font-medium text-on-surface">{sec.title}</h2>
              </div>
              <div className="space-y-4 text-base text-on-surface-variant">
                {sec.paras.map((p) => <p key={p}>{p}</p>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}