import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-outline-variant/40 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 py-8 w-full max-w-7xl mx-auto gap-4">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-lg font-bold text-on-surface">Contessa</Link>
          <span className="text-xs text-on-surface-variant">© 2027 Contessa AI. All rights reserved.</span>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <Link to="/workstation" className="text-on-surface-variant hover:text-on-surface transition-colors">Workstation</Link>
          <Link to="/verification" className="text-on-surface-variant hover:text-on-surface transition-colors">Verification</Link>
          <Link to="/agents" className="text-on-surface-variant hover:text-on-surface transition-colors">Agents</Link>
          <Link to="/licensing" className="text-on-surface-variant hover:text-on-surface transition-colors">Licensing</Link>
          <Link to="/compare" className="text-red-600 hover:text-red-700 transition-colors">Compare</Link>
          <Link to="/privacy" className="text-on-surface-variant hover:text-on-surface transition-colors">Privacy</Link>
          <Link to="/terms" className="text-on-surface-variant hover:text-on-surface transition-colors">Terms</Link>
        </div>
      </div>
    </footer>
  );
}