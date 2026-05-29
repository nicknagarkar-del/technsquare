import TechnsquareLogo from "@/components/TechnsquareLogo";
import { Link, useRouterState } from "@tanstack/react-router";
import { Linkedin, Menu, X } from "lucide-react";
import { useState } from "react";

export default function SiteHeader() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Services", path: "/services" },
    { label: "Industries", path: "/industries" },
    { label: "Locations", path: "/locations" },
    { label: "Clients", path: "/clients" },
    { label: "AI Partners", path: "/ai-partners" },
    { label: "QR Tools", path: "/qr-scanner" },
    { label: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) =>
    currentPath === path || currentPath.startsWith(`${path}/`);

  return (
    <header className="sticky top-0 z-50 w-full overflow-hidden border-b border-white/20">
      <div className="absolute inset-0 header-animated-bg" />
      <div className="tech-pattern-overlay opacity-50" />

      <div className="container relative flex h-16 items-center justify-between gap-4">
        {/* Logo + tagline */}
        <Link
          to="/"
          className="flex items-center shrink-0"
          data-ocid="site.logo_link"
        >
          <div className="flex flex-col">
            <TechnsquareLogo height={34} />
            <span className="hidden lg:block text-[9px] italic tracking-wide text-[#38bdf8] opacity-80 mt-0.5 leading-tight max-w-[220px] truncate">
              Empowering Enterprises Globally with Intelligent Technology &amp;
              Skilled Talent
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center md:gap-5 lg:gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              data-ocid={`nav.${item.label.toLowerCase().replace(" ", "_")}_link`}
              className={`nav-link-animated text-sm font-medium transition-colors hover:text-blue-300 ${
                isActive(item.path) ? "text-blue-300 active" : "text-white/85"
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Request Consultation CTA */}
          <Link
            to="/consultation"
            data-ocid="nav.request_consultation_button"
            className="btn-primary-gradient ml-2 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-trust transition-all hover:scale-105 hover:shadow-elevated"
          >
            Request Consultation
          </Link>
          {/* Share on LinkedIn */}
          <a
            href="https://www.linkedin.com/sharing/share-offsite/?url=https://technsquare-lxq.caffeine.xyz"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="nav.share_linkedin_button"
            className="ml-1 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-trust transition-all hover:scale-105 hover:shadow-elevated"
            style={{ backgroundColor: "#0077B5" }}
            aria-label="Share Technsquare on LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
            Share on LinkedIn
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="text-white md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.mobile_menu_toggle"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="relative border-t border-blue-800/40 bg-[#0a1628]/97 md:hidden">
          <nav
            className="container flex flex-col py-4"
            data-ocid="nav.mobile_menu"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`border-b border-white/8 py-3 text-sm font-medium transition-colors hover:text-blue-300 ${
                  isActive(item.path) ? "text-blue-300" : "text-white/85"
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-ocid={`nav.mobile.${item.label.toLowerCase().replace(" ", "_")}_link`}
              >
                {item.label}
              </Link>
            ))}
            {/* Mobile Request Consultation CTA */}
            <Link
              to="/consultation"
              data-ocid="nav.mobile_request_consultation_button"
              className="btn-primary-gradient mt-4 flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold text-white shadow-trust"
              onClick={() => setMobileMenuOpen(false)}
            >
              Request Consultation
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
