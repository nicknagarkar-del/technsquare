import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Html5Qrcode } from "html5-qrcode";
import {
  Camera,
  Check,
  Copy,
  Download,
  QrCode,
  RefreshCw,
  X,
} from "lucide-react";
import QRCode from "qrcode";
import { useCallback, useEffect, useRef, useState } from "react";
import PageHero from "../components/PageHero";

// --- Circuit Overlay ---

const CIRCUIT_ANIM_CSS = `@keyframes qr-trace {
  0% { stroke-dashoffset: 300; opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 0.7; }
  100% { stroke-dashoffset: 0; opacity: 0; }
}`;

function CircuitOverlay() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      <svg
        width="100%"
        height="100%"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <pattern
            id="qr-circuit-grid"
            x="0"
            y="0"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="rgba(59,130,246,0.12)"
              strokeWidth="0.5"
            />
          </pattern>
          <pattern
            id="qr-circuit-dots"
            x="0"
            y="0"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="0" cy="0" r="1.2" fill="rgba(0,212,255,0.18)" />
            <circle cx="60" cy="0" r="1.2" fill="rgba(0,212,255,0.18)" />
            <circle cx="0" cy="60" r="1.2" fill="rgba(0,212,255,0.18)" />
          </pattern>
          <style>{CIRCUIT_ANIM_CSS}</style>
        </defs>
        <rect width="100%" height="100%" fill="url(#qr-circuit-grid)" />
        <rect width="100%" height="100%" fill="url(#qr-circuit-dots)" />
        <line
          x1="120"
          y1="0"
          x2="120"
          y2="100%"
          stroke="rgba(0,212,255,0.18)"
          strokeWidth="1"
          strokeDasharray="40 260"
          style={{ animation: "qr-trace 3.5s ease-in-out infinite" }}
        />
        <line
          x1="360"
          y1="0"
          x2="360"
          y2="100%"
          stroke="rgba(59,130,246,0.18)"
          strokeWidth="1"
          strokeDasharray="60 240"
          style={{ animation: "qr-trace 4.2s ease-in-out infinite 1.3s" }}
        />
        <line
          x1="0"
          y1="180"
          x2="100%"
          y2="180"
          stroke="rgba(0,212,255,0.14)"
          strokeWidth="1"
          strokeDasharray="50 250"
          style={{ animation: "qr-trace 5s ease-in-out infinite 0.6s" }}
        />
        <line
          x1="0"
          y1="420"
          x2="100%"
          y2="420"
          stroke="rgba(59,130,246,0.14)"
          strokeWidth="1"
          strokeDasharray="80 220"
          style={{ animation: "qr-trace 4.8s ease-in-out infinite 2s" }}
        />
      </svg>
    </div>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

type ScanState = "idle" | "requesting" | "scanning" | "result" | "error";

// ─── QR Scanner Tab ──────────────────────────────────────────────────────────

function QRScannerTab() {
  const [scanState, setScanState] = useState<ScanState>("idle");
  const [scannedText, setScannedText] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const html5QrCodeRef = useRef<Html5Qrcode | null>(null);
  const scannerContainerId = "qr-scanner-container";

  const stopScanner = useCallback(async () => {
    if (html5QrCodeRef.current?.isScanning) {
      try {
        await html5QrCodeRef.current.stop();
        html5QrCodeRef.current.clear();
      } catch {
        // ignore stop errors
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      stopScanner();
    };
  }, [stopScanner]);

  const startScanning = useCallback(async () => {
    setScanState("requesting");
    setErrorMsg("");
    setScannedText("");

    try {
      const html5QrCode = new Html5Qrcode(scannerContainerId);
      html5QrCodeRef.current = html5QrCode;

      setScanState("scanning");

      await html5QrCode.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0,
        },
        (decodedText) => {
          setScannedText(decodedText);
          setScanState("result");
          stopScanner();
        },
        () => {
          // scanning in progress — no-op
        },
      );
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Camera access denied or unavailable";
      setErrorMsg(message);
      setScanState("error");
    }
  }, [stopScanner]);

  const handleScanAgain = useCallback(async () => {
    await stopScanner();
    setScannedText("");
    setCopied(false);
    setScanState("idle");
  }, [stopScanner]);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(scannedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [scannedText]);

  const isUrl = (text: string) => {
    try {
      const url = new URL(text);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Camera viewport */}
      <div
        className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-blue-500/30 bg-[#0a1628]"
        style={{ minHeight: 320 }}
      >
        {/* Scanner element — always mounted so html5-qrcode can attach */}
        <div
          id={scannerContainerId}
          className={`w-full ${scanState === "scanning" ? "block" : "hidden"}`}
        />

        {/* Idle state */}
        {scanState === "idle" && (
          <div
            className="flex flex-col items-center justify-center gap-4 p-10 text-center"
            style={{ minHeight: 320 }}
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-500/10 ring-2 ring-blue-500/30">
              <Camera className="h-10 w-10 text-[#3B82F6]" />
            </div>
            <p className="text-sm text-white/60">
              Point your camera at a QR code to scan it instantly
            </p>
            <Button
              data-ocid="qr_scanner.start_button"
              onClick={startScanning}
              className="mt-2 bg-[#3B82F6] text-white hover:bg-blue-500"
            >
              <Camera className="mr-2 h-4 w-4" />
              Start Camera
            </Button>
          </div>
        )}

        {/* Requesting state */}
        {scanState === "requesting" && (
          <div
            className="flex flex-col items-center justify-center gap-3 p-10 text-center"
            style={{ minHeight: 320 }}
          >
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-blue-500/30 border-t-[#3B82F6]" />
            <p className="text-sm text-white/60">Requesting camera access…</p>
          </div>
        )}

        {/* Scanning — overlay scan corners */}
        {scanState === "scanning" && (
          <>
            {/* corner guides */}
            <div className="pointer-events-none absolute inset-0 z-10">
              <div className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2">
                {["top-left", "top-right", "bottom-left", "bottom-right"].map(
                  (pos) => (
                    <span
                      key={pos}
                      className={`absolute h-8 w-8 border-[3px] border-[#3B82F6] ${
                        pos.includes("top") ? "top-0" : "bottom-0"
                      } ${pos.includes("left") ? "left-0" : "right-0"} ${
                        pos === "top-left"
                          ? "rounded-tl-lg border-r-0 border-b-0"
                          : pos === "top-right"
                            ? "rounded-tr-lg border-l-0 border-b-0"
                            : pos === "bottom-left"
                              ? "rounded-bl-lg border-r-0 border-t-0"
                              : "rounded-br-lg border-l-0 border-t-0"
                      }`}
                    />
                  ),
                )}
                {/* scanning line */}
                <div
                  className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent"
                  style={{
                    animation: "scan-line 2s ease-in-out infinite",
                    top: "50%",
                  }}
                />
              </div>
            </div>
            <button
              type="button"
              data-ocid="qr_scanner.stop_button"
              onClick={handleScanAgain}
              className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[#0a1628]/80 text-white/70 hover:text-white"
              aria-label="Stop scanning"
            >
              <X className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Error state */}
        {scanState === "error" && (
          <div
            className="flex flex-col items-center justify-center gap-4 p-10 text-center"
            data-ocid="qr_scanner.error_state"
            style={{ minHeight: 320 }}
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10 ring-2 ring-red-500/30">
              <X className="h-8 w-8 text-red-400" />
            </div>
            <p className="text-sm text-red-400">{errorMsg}</p>
            <Button
              data-ocid="qr_scanner.retry_button"
              onClick={startScanning}
              variant="outline"
              className="border-blue-500/30 text-white hover:bg-blue-500/10"
            >
              <RefreshCw className="mr-2 h-4 w-4" /> Try Again
            </Button>
          </div>
        )}
      </div>

      {/* Result card */}
      {scanState === "result" && scannedText && (
        <div
          className="w-full max-w-sm rounded-2xl border border-blue-500/30 bg-[#0c1f3f] p-5"
          data-ocid="qr_scanner.success_state"
        >
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-500/20">
              <Check className="h-4 w-4 text-green-400" />
            </div>
            <span className="text-sm font-semibold text-white">
              QR Code Scanned
            </span>
          </div>

          <p className="mb-4 break-all rounded-lg bg-[#0a1628] px-4 py-3 text-sm font-mono text-[#38bdf8]">
            {scannedText}
          </p>

          {isUrl(scannedText) && (
            <a
              href={scannedText}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-3 flex items-center gap-2 text-sm text-blue-400 underline underline-offset-4 hover:text-blue-300"
            >
              Open link ↗
            </a>
          )}

          <div className="flex flex-wrap gap-2">
            <Button
              data-ocid="qr_scanner.copy_button"
              size="sm"
              onClick={handleCopy}
              className="bg-[#3B82F6] text-white hover:bg-blue-500"
            >
              {copied ? (
                <>
                  <Check className="mr-1.5 h-3.5 w-3.5" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="mr-1.5 h-3.5 w-3.5" /> Copy
                </>
              )}
            </Button>
            <Button
              data-ocid="qr_scanner.scan_again_button"
              size="sm"
              variant="outline"
              onClick={handleScanAgain}
              className="border-blue-500/30 text-white hover:bg-blue-500/10"
            >
              <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Scan Again
            </Button>
          </div>
        </div>
      )}

      {/* Tips */}
      {(scanState === "idle" || scanState === "error") && (
        <div className="w-full max-w-sm rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/40">
            Tips
          </p>
          <ul className="space-y-1.5 text-xs text-white/50">
            <li>• Hold your device steady and ensure good lighting</li>
            <li>• Keep the QR code within the scan frame</li>
            <li>• Works with URLs, vCards, WiFi, and plain text</li>
          </ul>
        </div>
      )}
    </div>
  );
}

// ─── QR Generator Tab ─────────────────────────────────────────────────────────

function QRGeneratorTab() {
  const [inputText, setInputText] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState("");

  const handleGenerate = useCallback(async () => {
    const text = inputText.trim();
    if (!text) return;
    setGenerating(true);
    setGenError("");
    try {
      const dataUrl = await QRCode.toDataURL(text, {
        width: 400,
        margin: 2,
        color: {
          dark: "#0F172A",
          light: "#FFFFFF",
        },
        errorCorrectionLevel: "H",
      });
      setQrDataUrl(dataUrl);
    } catch (err) {
      setGenError(
        err instanceof Error ? err.message : "Failed to generate QR code",
      );
    } finally {
      setGenerating(false);
    }
  }, [inputText]);

  const handleDownload = useCallback(() => {
    if (!qrDataUrl) return;
    const a = document.createElement("a");
    a.href = qrDataUrl;
    a.download = "technsquare-qr.png";
    a.click();
  }, [qrDataUrl]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleGenerate();
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Input */}
      <div className="w-full max-w-sm space-y-3">
        <label
          htmlFor="qr-input"
          className="block text-sm font-medium text-white/70"
        >
          Text or URL to encode
        </label>
        <textarea
          id="qr-input"
          data-ocid="qr_generator.textarea"
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
            setQrDataUrl(null);
          }}
          onKeyDown={handleKeyDown}
          placeholder="https://technsquare.com  —  or any text, vCard, WiFi…"
          rows={3}
          className="w-full resize-none rounded-xl border border-blue-500/30 bg-[#0a1628] px-4 py-3 text-sm text-white placeholder-white/30 outline-none ring-0 focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/40"
        />
        <Button
          data-ocid="qr_generator.generate_button"
          onClick={handleGenerate}
          disabled={!inputText.trim() || generating}
          className="w-full bg-[#3B82F6] text-white hover:bg-blue-500 disabled:opacity-50"
        >
          {generating ? (
            <>
              <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white inline-block" />{" "}
              Generating…
            </>
          ) : (
            <>
              <QrCode className="mr-2 h-4 w-4" /> Generate QR Code
            </>
          )}
        </Button>
        {genError && (
          <p
            className="text-xs text-red-400"
            data-ocid="qr_generator.error_state"
          >
            {genError}
          </p>
        )}
      </div>

      {/* Generated QR preview */}
      {qrDataUrl && (
        <div
          className="flex flex-col items-center gap-4 rounded-2xl border border-blue-500/30 bg-[#0c1f3f] p-6"
          data-ocid="qr_generator.success_state"
        >
          <img
            src={qrDataUrl}
            alt="Generated QR code"
            className="h-52 w-52 rounded-xl shadow-lg shadow-black/40"
          />
          <p className="max-w-[200px] break-all text-center text-xs text-white/50">
            {inputText.length > 60 ? `${inputText.slice(0, 60)}…` : inputText}
          </p>
          <Button
            data-ocid="qr_generator.download_button"
            onClick={handleDownload}
            className="bg-[#3B82F6] text-white hover:bg-blue-500"
          >
            <Download className="mr-2 h-4 w-4" /> Download PNG
          </Button>
        </div>
      )}

      {/* Use-case hints */}
      {!qrDataUrl && (
        <div className="grid w-full max-w-sm grid-cols-2 gap-3">
          {[
            {
              icon: "🪪",
              label: "Business Cards",
              hint: "Share contact details",
            },
            { icon: "🎫", label: "Events", hint: "Instant registration" },
            { icon: "📋", label: "Onboarding", hint: "Client portal links" },
            { icon: "📶", label: "WiFi", hint: "Guest network access" },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                if (item.label === "WiFi")
                  setInputText("WIFI:T:WPA;S:TechnsquareGuest;P:Welcome2024;;");
                else if (item.label === "Business Cards")
                  setInputText(
                    "BEGIN:VCARD\nVERSION:3.0\nFN:John Smith\nORG:Technsquare\nTEL:+1-800-555-0100\nEMAIL:john@technsquare.com\nURL:https://technsquare.com\nEND:VCARD",
                  );
                else if (item.label === "Events")
                  setInputText("https://technsquare.com/events/summit-2026");
                else setInputText("https://technsquare.com/client-portal");
                setQrDataUrl(null);
              }}
              className="group rounded-xl border border-white/10 bg-white/5 p-3 text-left transition-colors hover:border-blue-500/30 hover:bg-blue-500/10"
            >
              <span className="block text-lg mb-1">{item.icon}</span>
              <span className="block text-xs font-semibold text-white">
                {item.label}
              </span>
              <span className="block text-[11px] text-white/40">
                {item.hint}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function QRScannerPage() {
  return (
    <div className="relative min-h-screen bg-[#0a1628]">
      <CircuitOverlay />
      {/* Hero */}
      <PageHero
        imageSrc="/assets/generated/hero-qr.dim_1920x800.png"
        title="QR Code Tools"
        subtitle="Scan & generate QR codes for client onboarding, events, and business cards — designed for Technsquare's global operations."
        overlayColor="from-[#0a1628]/90 via-blue-900/70 to-blue-700/40"
        accentClass="hero-accent-qr"
        scene3DType="qr"
      />

      {/* Content */}
      <section className="relative container py-12">
        <div className="mx-auto max-w-lg">
          <Tabs defaultValue="scanner" className="w-full">
            <TabsList
              data-ocid="qr_tools.tab"
              className="mb-8 grid w-full grid-cols-2 rounded-xl backdrop-blur-sm bg-white/5 border border-white/5 p-1"
            >
              <TabsTrigger
                value="scanner"
                data-ocid="qr_tools.scanner_tab"
                className="rounded-lg text-white/60 data-[state=active]:bg-[#3B82F6] data-[state=active]:text-white"
              >
                <Camera className="mr-2 h-4 w-4" /> Scanner
              </TabsTrigger>
              <TabsTrigger
                value="generator"
                data-ocid="qr_tools.generator_tab"
                className="rounded-lg text-white/60 data-[state=active]:bg-[#3B82F6] data-[state=active]:text-white"
              >
                <QrCode className="mr-2 h-4 w-4" /> Generator
              </TabsTrigger>
            </TabsList>

            <TabsContent value="scanner">
              <div className="rounded-2xl backdrop-blur-sm bg-white/5 border border-white/5 p-6 shadow-[0_0_20px_rgba(59,130,246,0.15)]">
                <QRScannerTab />
              </div>
            </TabsContent>
            <TabsContent value="generator">
              <div className="rounded-2xl backdrop-blur-sm bg-white/5 border border-white/5 p-6 shadow-[0_0_20px_rgba(59,130,246,0.15)]">
                <QRGeneratorTab />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Use cases strip */}
      <section className="relative bg-[#060e1c] py-12">
        <div className="container">
          <h2 className="mb-8 text-center text-xl font-semibold text-white">
            How Technsquare Uses QR Codes
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Client Onboarding",
                desc: "Instant portal access via QR on welcome kits and emails.",
                icon: "🚀",
              },
              {
                title: "Tech Events & Summits",
                desc: "Badge check-in and session tracking with a single scan.",
                icon: "🎤",
              },
              {
                title: "Business Cards",
                desc: "Contactless vCard sharing for global sales teams.",
                icon: "🪪",
              },
              {
                title: "GCC Site Access",
                desc: "Secure visitor entry at Global Capability Centers.",
                icon: "🏢",
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className="rounded-xl backdrop-blur-sm bg-white/5 border border-white/5 p-5 transition-all hover:border-white/10 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:-translate-y-0.5"
                data-ocid={`qr_tools.use_case.${i + 1}`}
              >
                <span className="mb-3 block text-2xl">{item.icon}</span>
                <h3 className="mb-1 text-sm font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-white/50">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scanning line keyframe — injected inline so it doesn't pollute global CSS */}
      <style>{`
        @keyframes scan-line {
          0%, 100% { transform: translateY(-120px); opacity: 0.8; }
          50% { transform: translateY(120px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
