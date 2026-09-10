import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  ChevronRight,
  CreditCard,
  Globe,
  Heart,
  LayoutGrid,
  Package,
  Search,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Star,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import IndustryDetailPage, {
  type IndustryDetailData,
} from "./IndustryDetailPage";

const data: IndustryDetailData = {
  slug: "retail",
  name: "Retail & E-commerce",
  industryType: "retail",
  heroTitle: "Retail & E-commerce Solutions",
  heroSubtitle:
    "Building intelligent, omnichannel retail experiences powered by AI-driven personalization, real-time inventory systems, and scalable commerce platforms.",
  overview: [
    "Technsquare helps retail and e-commerce leaders compete in the digital-first era by delivering robust, scalable commerce platforms that unify every customer touchpoint — web, mobile, in-store POS, and marketplace channels. We combine Microsoft Dynamics 365 Commerce, Oracle Cloud ERP, and modern composable architectures to give retailers a single view of inventory, orders, and customers across every channel.",
    "Our AI/ML capabilities transform raw transaction data into revenue-driving intelligence: demand forecasting models that cut overstock by 30–50%, personalization engines that lift average order value, and churn prediction systems that give retention teams a 60-day early warning window. We integrate these models directly into commerce platforms and CRM systems, so insights surface where decisions are made — in Dynamics 365, Salesforce, and custom mobile apps.",
    "For high-growth retailers facing demand spikes, our staff augmentation model provides on-demand access to platform engineers, data scientists, and cloud architects — scaling your team up for peak season and back down without long-term hiring commitments. Our GCC model establishes a permanent offshore delivery center for retailers looking to build a sustainable competitive advantage through technology.",
  ],
  services: [
    {
      icon: ShoppingCart,
      title: "E-commerce Platform Development",
      description:
        "Custom e-commerce platforms and headless commerce implementations on Shopify Plus, Magento, and composable architectures. High-performance storefronts with React frontends, optimized for conversion and sub-2s page loads.",
    },
    {
      icon: Package,
      title: "Inventory Management Systems",
      description:
        "Real-time inventory tracking, multi-warehouse management, and automated replenishment systems integrated with ERP, 3PL, and marketplace channels. Scale to 10M+ SKUs with sub-100ms query performance.",
    },
    {
      icon: BarChart3,
      title: "Customer Analytics & AI",
      description:
        "Customer 360 data platforms with ML-powered segmentation, lifetime value prediction, and next-best-action models. Real-time behavioral analytics driving personalized experiences and smarter marketing spend.",
    },
    {
      icon: Smartphone,
      title: "Mobile Commerce",
      description:
        "Native iOS and Android apps plus progressive web apps delivering seamless mobile shopping experiences with one-click checkout, Apple/Google Pay, and push notification re-engagement flows.",
    },
    {
      icon: CreditCard,
      title: "POS & Payment Integration",
      description:
        "Unified POS systems connecting in-store and online channels with integrated payment processing via Stripe, Adyen, and Braintree. Omnichannel returns, BOPIS, and endless-aisle capabilities.",
    },
    {
      icon: Truck,
      title: "Supply Chain Optimization",
      description:
        "End-to-end supply chain visibility platforms connecting suppliers, 3PLs, and fulfillment centers. Demand-driven replenishment, carrier rate optimization, and last-mile delivery analytics.",
    },
    {
      icon: Star,
      title: "Recommendation Engines",
      description:
        "Collaborative filtering and deep learning recommendation models that increase average order value by surfacing the right product at the right moment across homepage, PDP, cart, and post-purchase flows.",
    },
    {
      icon: Heart,
      title: "Loyalty & Engagement Programs",
      description:
        "Points and tier-based loyalty platforms with gamification, referral rewards, and personalized offers. Integrated with CRM and marketing automation to drive repeat purchase and brand advocacy.",
    },
  ],
  techStack: [
    {
      category: "Commerce Platforms",
      items: [
        "Shopify Plus",
        "Magento",
        "Dynamics 365 Commerce",
        "Oracle Commerce",
      ],
    },
    {
      category: "Frontend & Mobile",
      items: ["React", "Next.js", "React Native", "TypeScript"],
    },
    {
      category: "Backend & APIs",
      items: ["Node.js", "Python", "GraphQL", "REST APIs", "Kafka"],
    },
    {
      category: "Data & AI",
      items: ["Azure ML", "Databricks", "MongoDB", "Elasticsearch", "Redis"],
    },
    {
      category: "Payments & CRM",
      items: ["Stripe", "Adyen", "Salesforce", "Braintree"],
    },
  ],
  stats: [
    {
      value: 80,
      suffix: "+",
      label: "Retail & E-commerce Clients",
      icon: Users,
    },
    { value: 3, suffix: "×", label: "Average Revenue Growth", icon: BarChart3 },
    {
      value: 60,
      suffix: "%",
      label: "Cart Abandonment Reduction",
      icon: ShoppingCart,
    },
    {
      value: 99,
      suffix: ".9%",
      label: "Platform Uptime During Peak",
      icon: Globe,
    },
  ],
  caseStudy: {
    client: "Regional Multi-Channel Retailer",
    challenge:
      "A 200-store retailer with a fast-growing online channel was operating on disconnected legacy systems — a 20-year-old inventory platform, a separate POS system, and a third e-commerce platform with no real-time stock sync. Overselling, stockouts, and manual reconciliation cost the business $4M annually.",
    solution:
      "Technsquare architected and built a unified inventory microservices platform on Azure with event-driven stock synchronization across all channels in real time. We integrated Kafka-based streaming from POS, warehouse management, and the Shopify storefront, with Elasticsearch powering a sub-100ms product catalog serving 10M+ SKUs.",
    result:
      "Built a real-time inventory management system that scaled to 10M+ SKUs — eliminating $3.8M in annual overstock/oversell losses and reducing order fulfillment time by 55%.",
    tags: [
      "Inventory Management",
      "Azure",
      "Kafka",
      "Shopify",
      "Microservices",
      "Real-Time",
    ],
  },
  process: [
    {
      step: 1,
      icon: Search,
      title: "Commerce Audit",
      description:
        "Deep-dive assessment of your current commerce stack, data flows, channel performance, and customer journey gaps to identify the highest-ROI modernization opportunities.",
    },
    {
      step: 2,
      icon: LayoutGrid,
      title: "Platform Design",
      description:
        "Omnichannel architecture design, data model unification, and composable commerce blueprint — with a phased migration roadmap that keeps your existing business running throughout.",
    },
    {
      step: 3,
      icon: Settings,
      title: "Build & Integrate",
      description:
        "Agile delivery of commerce platform, integrations, and ML models. Rigorous load testing ensures your platform handles Black Friday-scale traffic from day one.",
    },
    {
      step: 4,
      icon: Zap,
      title: "Optimize & Scale",
      description:
        "Continuous A/B testing, ML model retraining, and platform performance optimization — compounding gains in conversion, AOV, and customer lifetime value over time.",
    },
  ],
};

export default function RetailIndustryPage() {
  return (
    <div>
      <IndustryDetailPage data={data} />
      {/* ── SAP Commerce Cross-Navigation ── */}
      <section className="bg-[#070f1d] py-16">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <div className="flex flex-col items-center gap-6 rounded-2xl border border-blue-500/20 bg-blue-500/[0.04] p-8 text-center backdrop-blur-sm transition-all duration-300 hover:border-blue-400/40 hover:bg-blue-500/[0.07] md:flex-row md:text-left">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-500/15 ring-1 ring-blue-400/30">
                <ShoppingBag className="h-8 w-8 text-blue-400" />
              </div>
              <div className="flex-1">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-blue-400">
                  SAP for Retail
                </p>
                <h3 className="mb-2 text-xl font-bold text-white">
                  Explore SAP Commerce Solutions
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  Unify omnichannel commerce, streamline inventory, and deliver
                  AI-driven personalization with SAP CX and S/4HANA Retail —
                  purpose-built for global retail operations.
                </p>
              </div>
              <Link
                to="/services/sap-enterprise-solutions"
                data-ocid="retail.sap_crossnav_link"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
              >
                View SAP Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Talk to an Expert CTA ── */}
      <section className="bg-[#0a1628] py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ready to Accelerate Your Retail Digital Transformation?
            </h2>
            <p className="mb-8 text-lg text-blue-200/80 leading-relaxed">
              Technsquare helps retail leaders unify omnichannel experiences,
              deploy AI-driven personalization, and scale engineering capacity —
              delivering measurable increases in conversion, loyalty, and
              operational efficiency.
            </p>
            <Button
              type="button"
              data-ocid="retail.expert_cta_button"
              asChild
              className="btn-primary-gradient px-10 py-4 text-base font-semibold shadow-xl hover:scale-[1.04] hover:shadow-[0_0_24px_rgba(59,130,246,0.55)] transition-all duration-200"
            >
              <Link to="/contact">
                Schedule a Consultation
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
