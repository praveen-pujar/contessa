import { Link, useLocation } from "react-router-dom";

interface NavbarProps {
  onOpenWaitlist: (plan?: string) => void;
}

export function Navbar({ onOpenWaitlist }: NavbarProps) {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const linkClass = (path: string) =>
    `px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      pathname === path
        ? "text-primary font-semibold bg-primary-fixed/40"
        : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
    }`;

  return (
    <header className={isHome ? "fixed top-0 left-0 right-0 z-50 px-4" : "sticky top-4 z-50 px-4"}>
      <nav className="bg-surface-container-lowest/85 backdrop-blur-md rounded-xl max-w-5xl mx-auto mt-4 border border-outline-variant/40 shadow-sm">
        <div className="flex justify-between items-center px-6 py-3 w-full">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-lg bg-primary-container flex items-center justify-center text-on-primary shadow-sm">
              <span className="material-symbols-outlined text-[18px]">deployed_code</span>
            </div>
            {/* <span className="text-lg font-bold tracking-tight text-on-surface">Contessa</span> */}
                <span style={{ fontFamily: "'Germania One', sans-serif" }} className="text-2xl tracking-wide text-on-surface">
                  Contessa
                </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link to="/workstation" className={linkClass("/workstation")}>Workstation</Link>
            <Link to="/verification" className={linkClass("/verification")}>Verification</Link>
            <Link to="/agents" className={linkClass("/agents")}>Agents</Link>
            <Link to="/licensing" className={linkClass("/licensing")}>Licensing</Link>
            <Link
              to="/compare"
              className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                pathname === "/compare"
                  ? "text-red-700 bg-red-50"
                  : "text-red-600 hover:text-red-700 hover:bg-surface-container-low"
              }`}
            >
              Contessa Vs Others
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <Link to="/docs" className="hidden sm:inline-flex px-3.5 py-1.5 rounded-lg text-sm font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors">
              Docs
            </Link>
            <button
              type="button"
              onClick={() => onOpenWaitlist("Founder Mode")}
              className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-medium shadow-sm hover:bg-primary transition-all active:scale-[0.98]"
            >
              Join Waitlist
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}