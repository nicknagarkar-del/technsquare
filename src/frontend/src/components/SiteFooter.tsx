import TechnsquareLogo from "@/components/TechnsquareLogo";
import { Linkedin } from "lucide-react";
import { SiFacebook, SiX } from "react-icons/si";

function DownloadIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const appIdentifier =
    typeof window !== "undefined" ? window.location.hostname : "technsquare";

  function downloadSvg() {
    const svgContent = `<svg width="512" height="128" viewBox="0 0 512 128" fill="none" xmlns="http://www.w3.org/2000/svg" role="img">
  <title>Technsquare</title>
  <!-- Icon block -->
  <rect x="1" y="1" width="126" height="126" rx="27.72" fill="#0a1628" stroke="#0ea5e9" stroke-width="1.5"/>
  <!-- Horizontal bar of T -->
  <rect x="23.04" y="28.16" width="81.92" height="17.92" rx="5.12" fill="#38bdf8"/>
  <!-- Vertical stem of T -->
  <rect x="55.04" y="46.08" width="17.92" height="56.32" rx="5.12" fill="#38bdf8"/>
  <!-- Circuit nodes -->
  <circle cx="25.6" cy="37.12" r="6.4" fill="#0ea5e9"/>
  <circle cx="102.4" cy="37.12" r="6.4" fill="#0ea5e9"/>
  <circle cx="64" cy="99.84" r="6.4" fill="#0ea5e9"/>
  <!-- Circuit traces -->
  <line x1="16.64" y1="37.12" x2="19.2" y2="37.12" stroke="#0ea5e9" stroke-width="1.2" stroke-linecap="round"/>
  <line x1="108.8" y1="37.12" x2="111.36" y2="37.12" stroke="#0ea5e9" stroke-width="1.2" stroke-linecap="round"/>
  <line x1="64" y1="106.24" x2="64" y2="111.36" stroke="#0ea5e9" stroke-width="1.2" stroke-linecap="round"/>
  <!-- Wordmark -->
  <text x="138" y="87.04" font-family="Inter, Segoe UI, system-ui, sans-serif" font-weight="700" font-size="58.88" letter-spacing="0.01em" fill="#ffffff">Techn<tspan fill="#38bdf8">square</tspan></text>
</svg>`;
    const blob = new Blob([svgContent], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "technsquare-logo.svg";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      {/* ── Ready to Transform CTA Banner ── */}
      <div className="relative z-10 border-b border-blue-500/20 bg-gradient-to-r from-[#0a1628] via-[#0f2244] to-[#0a1628]">
        <div className="container py-12 flex flex-col items-center gap-6 text-center md:flex-row md:text-left md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              Ready to Transform Your Business?
            </h2>
            <p className="mt-2 max-w-xl text-white/70 text-sm md:text-base">
              Partner with Technsquare to accelerate digital transformation with
              enterprise-grade talent and technology solutions.
            </p>
          </div>
          <a
            href="/contact"
            data-ocid="footer.get_quote_button"
            className="btn-primary-gradient shrink-0 inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-trust transition-all hover:scale-105 hover:shadow-elevated"
          >
            Get a Quote
          </a>
        </div>
      </div>
      {/* Dark footer base */}
      <div className="absolute inset-0 bg-[#050f1e]" />
      {/* Slow-moving tech pattern overlay */}
      <div className="footer-tech-pattern" />

      <div className="container relative py-12">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <TechnsquareLogo height={32} />
            <p className="text-sm text-white/70 leading-relaxed">
              Global IT staff augmentation, enterprise consulting, and GCC
              services across India, Asia Pacific, and North America.
            </p>
            <p className="text-xs text-white/50">
              ISO 9001:2015 Certified · CMMI Level 3
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white uppercase tracking-wider">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a
                  href="/services"
                  className="hover:text-blue-300 transition-colors"
                >
                  Enterprise App Development
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="hover:text-blue-300 transition-colors"
                >
                  Product Engineering
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="hover:text-blue-300 transition-colors"
                >
                  Staff Augmentation
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="hover:text-blue-300 transition-colors"
                >
                  Global Capability Centers
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="hover:text-blue-300 transition-colors"
                >
                  Master Service Provider
                </a>
              </li>
              <li>
                <a
                  href="/ai-partners"
                  className="text-blue-400/80 hover:text-blue-300 transition-colors"
                >
                  AI Technology Partners
                </a>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white uppercase tracking-wider">
              Locations
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li className="font-medium text-white/90">India</li>
              <li className="pl-3">Hyderabad · Nagpur · Pune</li>
              <li className="font-medium text-white/90 mt-2">Asia Pacific</li>
              <li className="pl-3">Dubai · Singapore · Indonesia</li>
              <li className="font-medium text-white/90 mt-2">North America</li>
              <li className="pl-3">USA · Canada</li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white uppercase tracking-wider">
              Connect
            </h3>
            <ul className="space-y-2 text-sm text-white/70 mb-4">
              <li>
                <a
                  href="/contact"
                  className="hover:text-blue-300 transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/clients"
                  className="hover:text-blue-300 transition-colors"
                >
                  Our Clients
                </a>
              </li>
              <li>
                <a
                  href="/industries"
                  className="hover:text-blue-300 transition-colors"
                >
                  Industries
                </a>
              </li>
              <li>
                <a
                  href="/locations"
                  className="hover:text-blue-300 transition-colors"
                >
                  Global Offices
                </a>
              </li>
              <li>
                <a
                  href="/qr-scanner"
                  className="hover:text-blue-300 transition-colors"
                >
                  QR Tools
                </a>
              </li>
            </ul>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.linkedin.com/sharing/share-offsite/?url=https://technsquare-lxq.caffeine.xyz"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.share_linkedin_button"
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-all hover:scale-105 hover:opacity-90"
                style={{ backgroundColor: "#0077B5" }}
                aria-label="Share Technsquare on LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
                Share on LinkedIn
              </a>
              <div className="flex space-x-4">
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400/80 transition-colors hover:text-blue-300"
                  aria-label="X"
                >
                  <SiX className="h-5 w-5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400/80 transition-colors hover:text-blue-300"
                  aria-label="Facebook"
                >
                  <SiFacebook className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Brand Assets ── */}
        <div className="mt-10 rounded-xl border border-blue-500/20 bg-blue-950/30 px-6 py-6 backdrop-blur-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="mb-1 text-base font-semibold text-white">
                Brand Assets
              </h3>
              <p className="text-sm text-white/60">
                Download the official Technsquare logo for your use.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {/* PNG download */}
              <a
                href="/assets/generated/technsquare-logo.dim_512x128.png"
                download="technsquare-logo.png"
                data-ocid="brand_assets.download_png_button"
                className="inline-flex items-center gap-2 rounded-lg border border-sky-500/40 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-300 transition-colors hover:border-sky-400/70 hover:bg-sky-500/20 hover:text-sky-200"
              >
                <DownloadIcon />
                PNG
              </a>
              {/* Transparent PNG download */}
              <a
                href="/assets/generated/technsquare-logo-transparent.dim_512x128.png"
                download="technsquare-logo-transparent.png"
                data-ocid="brand_assets.download_png_transparent_button"
                className="inline-flex items-center gap-2 rounded-lg border border-sky-500/40 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-300 transition-colors hover:border-sky-400/70 hover:bg-sky-500/20 hover:text-sky-200"
              >
                <DownloadIcon />
                PNG (Transparent)
              </a>
              {/* SVG download */}
              <button
                type="button"
                onClick={downloadSvg}
                data-ocid="brand_assets.download_svg_button"
                className="inline-flex items-center gap-2 rounded-lg border border-blue-400/50 bg-blue-500/15 px-4 py-2 text-sm font-medium text-blue-300 transition-colors hover:border-blue-300/70 hover:bg-blue-500/25 hover:text-blue-200"
              >
                <DownloadIcon />
                SVG
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-6 md:flex-row">
          <p className="text-sm text-white/70">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(appIdentifier)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-sm text-white/70 text-right">
            © {currentYear} Technsquare. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
