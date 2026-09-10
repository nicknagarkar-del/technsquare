import { Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import FlashOverlay from "./FlashOverlay";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function MarketingLayout() {
  const routerState = useRouterState();
  const key = routerState.location.pathname;
  const [flashKey, setFlashKey] = useState(0);
  const lastTriggerTime = useRef(0);
  const COOLDOWN_MS = 2000;

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        if (window.scrollY < 5) {
          const now = Date.now();
          if (now - lastTriggerTime.current >= COOLDOWN_MS) {
            lastTriggerTime.current = now;
            setFlashKey((k) => k + 1);
          }
        }
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div key={key} className="page-transition-enter">
          <Outlet />
        </div>
      </main>
      <SiteFooter />
      {flashKey > 0 && <FlashOverlay key={flashKey} />}
    </div>
  );
}
