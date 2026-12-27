import React, { useState, useEffect } from "react";
import { trackEvent } from "../lib/analytics";

interface WaitlistModalProps {
  isOpen: boolean;
  defaultPlan: string;
  defaultEmail?: string;
  onClose: () => void;
}

export function WaitlistModal({ isOpen, defaultPlan, defaultEmail = "", onClose }: WaitlistModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState(defaultEmail);
  const [country, setCountry] = useState("");
  const [isSolo, setIsSolo] = useState(true);
  const [isEnterprise, setIsEnterprise] = useState(false);
  const [wantsUpdates, setWantsUpdates] = useState(true);
  const [plan, setPlan] = useState(defaultPlan);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setPlan(defaultPlan);
    setEmail(defaultEmail);
    if (isOpen) {
      setSubmitted(false);
      setErrorMsg("");
    }
  }, [defaultPlan, defaultEmail, isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, country, isSolo, isEnterprise, wantsUpdates, plan })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not submit waitlist.");
      trackEvent("waitlist_submitted", { plan, country, isSolo, isEnterprise });
      setSubmitted(true);
      setName("");
      setCountry("");
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-surface-container-lowest border border-outline-variant/50 rounded-2xl shadow-xl p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors text-xl leading-none"
        >
          ×
        </button>

        {!submitted ? (
          <div>
            <div className="mb-6 pr-6">
              <h3 className="font-serif text-2xl font-medium text-on-surface mb-1.5">Join the Contessa Waitlist</h3>
              <p className="text-xs text-on-surface-variant">Reserve your local-first autonomous engineering workstation.</p>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-medium text-on-surface mb-1.5">Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest text-sm text-on-surface px-3.5 py-2.5"
                  placeholder="Ada Lovelace"
                  required
                  type="text"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-on-surface mb-1.5">Email ID</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest text-sm text-on-surface px-3.5 py-2.5"
                  placeholder="you@company.com"
                  required
                  type="email"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-on-surface mb-1.5">Country</label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest text-sm text-on-surface px-3.5 py-2.5"
                  required
                >
                  <option value="">Select your country</option>
                  <option value="United States">United States</option>
                  <option value="India">India</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Germany">Germany</option>
                  <option value="Singapore">Singapore</option>
                  <option value="Australia">Australia</option>
                  <option value="Japan">Japan</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <label className="flex items-center gap-2.5 p-3 rounded-lg bg-surface-container-low/70 border border-outline-variant/40 cursor-pointer hover:bg-surface-container-low transition-colors">
                  <input checked={isSolo} onChange={(e) => setIsSolo(e.target.checked)} className="h-4 w-4 rounded border-outline-variant text-primary-container" type="checkbox" />
                  <span className="text-sm text-on-surface">Solo builder</span>
                </label>
                <label className="flex items-center gap-2.5 p-3 rounded-lg bg-surface-container-low/70 border border-outline-variant/40 cursor-pointer hover:bg-surface-container-low transition-colors">
                  <input checked={isEnterprise} onChange={(e) => setIsEnterprise(e.target.checked)} className="h-4 w-4 rounded border-outline-variant text-primary-container" type="checkbox" />
                  <span className="text-sm text-on-surface">Enterprise</span>
                </label>
              </div>
              <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
                <input checked={wantsUpdates} onChange={(e) => setWantsUpdates(e.target.checked)} className="h-4 w-4 rounded border-outline-variant text-primary-container" type="checkbox" />
                <span className="text-xs text-on-surface-variant">I wish to receive updates about your waitlist</span>
              </label>
              <div>
                <label className="block text-xs font-medium text-on-surface mb-1.5">Selected Plan</label>
                <select
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest text-sm text-on-surface px-3.5 py-2.5"
                  required
                >
                  <option value="Founder Mode">Founder Mode ($0)</option>
                  <option value="Pro Lead">Pro Lead ($19/mo)</option>
                  <option value="Team Studio">Team Studio ($39/seat)</option>
                  <option value="Enterprise Sovereign">Enterprise Sovereign ($79/seat)</option>
                </select>
              </div>
              {errorMsg && <p className="text-xs text-red-600 font-medium">{errorMsg}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 px-6 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-medium hover:bg-primary transition-all disabled:opacity-60"
              >
                {loading ? "Reserving Spot..." : "Join Waitlist"}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-4">
            <div className="w-12 h-12 rounded-full bg-primary-fixed text-primary flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-[24px]">check_circle</span>
            </div>
            <h3 className="font-serif text-2xl font-medium text-on-surface mb-2">You're on the list!</h3>
            <p className="text-xs text-on-surface-variant mb-6">
              Check your inbox for your Wave 1 confirmation email. We will reach out with your Contessa Workstation installer shortly.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full px-6 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-medium hover:bg-primary transition-all"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}