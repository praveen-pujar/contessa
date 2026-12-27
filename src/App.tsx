import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { WaitlistModal } from "./components/WaitlistModal";

import { HomePage } from "./pages/HomePage";
import { WorkstationPage } from "./pages/WorkstationPage";
import { VerificationPage } from "./pages/VerificationPage";
import { AgentsPage } from "./pages/AgentsPage";
import { LicensingPage } from "./pages/LicensingPage";
import { ComparePage } from "./pages/ComparePage";
import { DocsPage } from "./pages/DocsPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { TermsPage } from "./pages/TermsPage";
import { initAnalytics, trackPageView, trackEvent } from "./lib/analytics";

initAnalytics();

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    trackPageView(pathname);
  }, [pathname]);
  return null;
}

export function App() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Founder Mode");
  const [prefillEmail, setPrefillEmail] = useState("");

  const openWaitlist = (plan = "Founder Mode", email = "") => {
    trackEvent("waitlist_modal_opened", { plan });
    setSelectedPlan(plan);
    setPrefillEmail(email);
    setWaitlistOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <Navbar onOpenWaitlist={openWaitlist} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenWaitlist={openWaitlist} />} />
            <Route path="/workstation" element={<WorkstationPage onOpenWaitlist={openWaitlist} />} />
            <Route path="/verification" element={<VerificationPage />} />
            <Route path="/agents" element={<AgentsPage onOpenWaitlist={openWaitlist} />} />
            <Route path="/licensing" element={<LicensingPage onOpenWaitlist={openWaitlist} />} />
            <Route path="/compare" element={<ComparePage onOpenWaitlist={openWaitlist} />} />
            <Route path="/docs" element={<DocsPage onOpenWaitlist={openWaitlist} />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
          </Routes>
        </main>
        <Footer />
        <WaitlistModal isOpen={waitlistOpen} defaultPlan={selectedPlan} defaultEmail={prefillEmail} onClose={() => setWaitlistOpen(false)} />
      </div>
    </BrowserRouter>
  );
}

export default App;