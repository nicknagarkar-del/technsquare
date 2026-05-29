import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import MarketingLayout from "./components/MarketingLayout";
import AIPartnersPage from "./pages/AIPartnersPage";
import ClientsPage from "./pages/ClientsPage";
import ConsultationPage from "./pages/ConsultationPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import IndustriesPage from "./pages/IndustriesPage";
import LocationsPage from "./pages/LocationsPage";
import QRScannerPage from "./pages/QRScannerPage";
import ServicesPage from "./pages/ServicesPage";
import AutomotiveIndustryPage from "./pages/industries/AutomotiveIndustryPage";
import HealthcareIndustryPage from "./pages/industries/HealthcareIndustryPage";
import RetailIndustryPage from "./pages/industries/RetailIndustryPage";
import TechnologyIndustryPage from "./pages/industries/TechnologyIndustryPage";
import TelecomIndustryPage from "./pages/industries/TelecomIndustryPage";
import EORPage from "./pages/services/EORPage";
import EnterpriseAppDevelopmentPage from "./pages/services/EnterpriseAppDevelopmentPage";
import GlobalCapabilityCenterPage from "./pages/services/GlobalCapabilityCenterPage";
import MasterServiceProviderPage from "./pages/services/MasterServiceProviderPage";
import ProductEngineeringPage from "./pages/services/ProductEngineeringPage";
import StaffAugmentationPage from "./pages/services/StaffAugmentationPage";

const rootRoute = createRootRoute({
  component: MarketingLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: ServicesPage,
});

const industriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/industries",
  component: IndustriesPage,
});

const locationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/locations",
  component: LocationsPage,
});

const clientsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/clients",
  component: ClientsPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});
const consultationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/consultation",
  component: ConsultationPage,
});
const aiPartnersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ai-partners",
  component: AIPartnersPage,
});

const qrScannerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/qr-scanner",
  component: QRScannerPage,
});

const enterpriseAppDevRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/enterprise-application-development",
  component: EnterpriseAppDevelopmentPage,
});

const productEngineeringRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/product-engineering",
  component: ProductEngineeringPage,
});

const staffAugmentationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/staff-augmentation",
  component: StaffAugmentationPage,
});

const gccRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/global-capability-center",
  component: GlobalCapabilityCenterPage,
});

const eorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/employer-of-record",
  component: EORPage,
});

const mspRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/master-service-provider",
  component: MasterServiceProviderPage,
});

const technologyIndustryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/industries/technology",
  component: TechnologyIndustryPage,
});

const retailIndustryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/industries/retail",
  component: RetailIndustryPage,
});

const automotiveIndustryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/industries/automotive",
  component: AutomotiveIndustryPage,
});

const healthcareIndustryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/industries/healthcare",
  component: HealthcareIndustryPage,
});

const telecomIndustryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/industries/telecom",
  component: TelecomIndustryPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  servicesRoute,
  industriesRoute,
  locationsRoute,
  clientsRoute,
  contactRoute,
  consultationRoute,
  aiPartnersRoute,
  qrScannerRoute,
  enterpriseAppDevRoute,
  productEngineeringRoute,
  staffAugmentationRoute,
  gccRoute,
  eorRoute,
  mspRoute,
  technologyIndustryRoute,
  retailIndustryRoute,
  automotiveIndustryRoute,
  healthcareIndustryRoute,
  telecomIndustryRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
