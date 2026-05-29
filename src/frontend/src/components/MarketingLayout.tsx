import { Outlet, useRouterState } from "@tanstack/react-router";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function MarketingLayout() {
  const routerState = useRouterState();
  const key = routerState.location.pathname;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div key={key} className="page-transition-enter">
          <Outlet />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
