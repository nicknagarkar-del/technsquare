interface Testimonial {
  clientName: string;
  role: string;
  company: string;
  quote: string;
  metric: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    clientName: "David Carmichael",
    role: "Chief Information Officer",
    company: "Microsoft",
    quote:
      "Technsquare's Microsoft Technologies practice delivered our Azure-based hybrid cloud transformation on an aggressive 9-month timeline. Their certified architects seamlessly integrated with our internal teams and reduced cloud infrastructure costs by 38%, exceeding every milestone set at kick-off.",
    metric: "38% infrastructure cost reduction",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face",
  },
  {
    clientName: "Priya Nair",
    role: "VP, Oracle Cloud Transformation",
    company: "Oracle",
    quote:
      "We partnered with Technsquare for an end-to-end Oracle Cloud ERP migration across 14 business units. Zero downtime during cutover, a 60% faster period-close cycle, and a dedicated support team that felt like a natural extension of our own organisation.",
    metric: "60% faster period-close cycle",
    avatar:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=80&h=80&fit=crop&crop=face",
  },
  {
    clientName: "Anil Sharma",
    role: "Global Head of Delivery",
    company: "Infosys",
    quote:
      "Technsquare's staff augmentation programme filled 45 niche AI/ML engineering positions within six weeks — roles we had been unable to close for months. Their candidate quality and cultural fit with our delivery centres in Hyderabad and Pune were exceptional across the board.",
    metric: "45 AI/ML hires in 6 weeks",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop&crop=face",
  },
  {
    clientName: "Rekha Menon",
    role: "Chief Technology Officer",
    company: "TCS",
    quote:
      "Technsquare established a Global Capability Centre for our semiconductor validation unit in Hyderabad in under 90 days. They managed everything from talent sourcing to compliance and delivered a team of 80 engineers ready to contribute from day one, reducing our validation cycle by 32%.",
    metric: "32% validation cycle reduction",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face",
  },
  {
    clientName: "Suresh Patil",
    role: "Director of Engineering",
    company: "Wipro",
    quote:
      "Our product engineering engagement with Technsquare transformed a legacy monolithic platform into a cloud-native microservices architecture in 11 months. Deployment frequency jumped 3x and production incidents fell by 55%, directly improving our client SLA scores.",
    metric: "3x deployment velocity",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
  },
  {
    clientName: "Sarah Mitchell",
    role: "Managing Director, Technology",
    company: "Accenture",
    quote:
      "Technsquare served as our Master Service Provider for a multi-geography Microsoft Dynamics 365 rollout spanning India, Singapore, and Dubai. Consistent governance, a single point of accountability, and on-time delivery across every regional phase made them an indispensable partner.",
    metric: "3-region rollout on schedule",
    avatar:
      "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=80&h=80&fit=crop&crop=face",
  },
  {
    clientName: "James Whitfield",
    role: "VP, Enterprise Architecture",
    company: "IBM",
    quote:
      "We engaged Technsquare to build an AI-powered anomaly detection system for our mainframe monitoring suite. The ML models they delivered reduced false-positive alerts by 72% and cut mean-time-to-resolution by half, dramatically improving our operations team efficiency.",
    metric: "72% reduction in false-positive alerts",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
  },
  {
    clientName: "Marcus Holden",
    role: "Chief Digital Officer",
    company: "SAP",
    quote:
      "Technsquare's enterprise application development team built a custom SAP integration layer connecting our ERP to five third-party logistics platforms. The solution eliminated manual reconciliation work entirely and saved over 1,200 staff hours per month from day one.",
    metric: "1,200 staff hours saved monthly",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
  },
  {
    clientName: "Angela Torres",
    role: "Global Technology Director",
    company: "Deloitte",
    quote:
      "Technsquare augmented our risk analytics practice with a team of 30 senior data engineers and cloud architects within four weeks. Their professionals brought deep Oracle Cloud and Azure expertise that accelerated our client delivery pipeline by 45% in the first half-year.",
    metric: "45% faster client delivery pipeline",
    avatar:
      "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=80&h=80&fit=crop&crop=face",
  },
  {
    clientName: "Stefan Brandt",
    role: "SVP, Digital Engineering",
    company: "Capgemini",
    quote:
      "Technsquare's AI/ML centre of excellence helped us build a computer vision quality-inspection system for an automotive client. The model achieved 97.4% defect detection accuracy, replaced 100% of manual inspection at one line, and delivered ROI in under seven months.",
    metric: "97.4% defect detection accuracy",
    avatar:
      "https://images.unsplash.com/photo-1463453091185-61582044d556?w=80&h=80&fit=crop&crop=face",
  },
  {
    clientName: "Kavitha Reddy",
    role: "Head of Global Capability Centres",
    company: "HCL Technologies",
    quote:
      "Technsquare designed and operationalised our GCC in Pune from ground up — legal entity, facilities, HR framework, and 120 engineers onboarded in 100 days. Their GCC-as-a-Service model gave us full operational control while they handled every administrative complexity.",
    metric: "120-engineer GCC live in 100 days",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face",
  },
  {
    clientName: "Soo-Yeon Park",
    role: "Chief Information Officer",
    company: "Cognizant",
    quote:
      "We leveraged Technsquare's semiconductor services expertise to staff a hardware verification team supporting our IoT platform division. Complex RTL debugging and protocol validation skills that are nearly impossible to source externally were available to us within three weeks.",
    metric: "3-week specialist team deployment",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative section-padding overflow-hidden">
      {/* Deep navy gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, #060f1e 0%, #0d1f3c 40%, #0a1628 100%)",
        }}
      />
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(56,189,248,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="container relative">
        {/* Section heading */}
        <div className="mb-12 text-center">
          <span className="badge-tech mb-3 inline-block">Client Voices</span>
          <h2 className="text-h2 font-bold tracking-tight text-white">
            Trusted by Global Enterprise Leaders
          </h2>
          <p className="mt-3 text-lg text-white/65 max-w-2xl mx-auto">
            CIOs, CTOs, and technology directors share the outcomes Technsquare
            delivered.
          </p>
        </div>

        {/* Testimonial grid — 4 per row on xl, 3 on lg, 2 on md, 1 on mobile */}
        <div
          className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4"
          data-ocid="testimonials.list"
        >
          {testimonials.map((t, i) => (
            <div
              key={t.clientName}
              className="trust-card flex flex-col gap-4"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              {/* Metric badge */}
              <span className="self-start badge-tech text-xs font-semibold">
                {t.metric}
              </span>

              {/* Quote */}
              <blockquote className="flex-1 text-sm leading-relaxed text-white/80">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Attribution */}
              <div className="border-t border-blue-500/20 pt-4 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.clientName}
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-sky-500/40 ring-offset-2 ring-offset-[#0d1f3c]"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="font-semibold text-white text-sm truncate">
                    {t.clientName}
                  </p>
                  <p className="text-xs text-blue-300/90 mt-0.5 truncate">
                    {t.role}
                  </p>
                  <p className="text-xs text-white/55 mt-0.5 truncate">
                    {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA below testimonials */}
        <div className="mt-12 flex justify-center">
          <a
            href="/clients"
            data-ocid="testimonials.view_clients_button"
            className="btn-secondary-outline inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all hover:scale-105"
          >
            View All Client Stories
          </a>
        </div>
      </div>
    </section>
  );
}
