import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  HardHat,
  KeyRound,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { pageHead, faqJsonLd } from "../lib/seo";
import { HOME_FAQS, servicePathForSpecialty, AREA_PAGES } from "../lib/seo-content";
import { FaqSection, ServiceImage, DecorGrid } from "../components/SeoSections";
import {
  AREAS_SHORT,
  BUSINESS_INFO,
  CORE_SPECIALTIES,
  PHONE_HREF,
  WORK_GALLERY,
} from "../lib/business-data";
import { QuoteRequestForm } from "../components/QuoteRequestForm";
import { WorkShowcaseGallery } from "../components/WorkShowcaseGallery";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "New Construction & Commercial Cleaning | Clarksville, Dickson, Erin TN",
      description:
        "Legacy Sisters Southern Cleaning Solutions: a locally owned team cleaning newly built homes, offices, houses and apartments in Erin, Clarksville, Dickson and nearby, TN. Free quote.",
      path: "/",
      jsonLd: [faqJsonLd(HOME_FAQS)],
    }),
  component: Index,
});

// Small tracked label above section headings, with an icon.
function Eyebrow({
  children,
  icon: Icon = HardHat,
}: {
  children: ReactNode;
  icon?: typeof HardHat;
}) {
  return (
    <p className="eyebrow flex items-center gap-2 text-accent text-xs sm:text-sm">
      <Icon className="w-4 h-4" />
      {children}
    </p>
  );
}

const TRUST_POINTS = [
  { icon: HardHat, title: "New Builds", sub: "Our specialty" },
  { icon: Building2, title: "Commercial", sub: "Offices & shops" },
  { icon: Users, title: "Locally Owned", sub: "Family business" },
  { icon: MapPin, title: "Local", sub: `${AREA_PAGES.length} Middle TN towns` },
];

const NEW_BUILD_CHECKLIST = [
  "Drywall and construction dust off every surface",
  "Stickers and residue off windows, tubs and fixtures",
  "Cabinets, closets and appliances wiped inside and out",
  "Window sills, tracks, baseboards and trim cleaned",
  "Floors vacuumed and mopped wall to wall",
  "Final walk-through before the keys change hands",
];

const WHY_US = [
  {
    title: "New construction is our specialty",
    text: "We know where construction dust settles and what a builder's punch list expects.",
  },
  {
    title: "Locally owned and run",
    text: "Owners Lisa Thrasher and Michelle Roden run the business and stand behind every job.",
  },
  {
    title: "Homes and businesses",
    text: "New builds, offices, houses and apartments, plus carpet, tile and dryer vent cleaning.",
  },
  {
    title: "Works around your dates",
    text: "Closing days, move-ins and business hours: we plan the clean around them.",
  },
];

const STEPS = [
  {
    icon: ClipboardList,
    title: "Tell us about the job",
    text: "Fill out the quote form or call. Where it is, what needs cleaning and when.",
  },
  {
    icon: CalendarCheck,
    title: "Get your quote & a date",
    text: "We get back to you with a price and book a day that works.",
  },
  {
    icon: KeyRound,
    title: "Walk into a clean space",
    text: "Move in, hand over the keys or open the doors to a clean building.",
  },
];

export function Index() {
  return (
    <div className="space-y-20 md:space-y-28">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground pt-12 pb-20 md:pt-20 md:pb-28">
        <DecorGrid />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Eyebrow>Clarksville · Dickson · Erin &amp; nearby</Eyebrow>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.04]">
              New Construction &amp; Commercial Cleaning in Middle Tennessee
            </h1>
            <p className="text-base sm:text-lg text-primary-foreground/80 max-w-xl leading-relaxed">
              <strong className="text-white">{BUSINESS_INFO.name}</strong> is a locally owned team
              cleaning newly built homes, offices, houses and apartments across {AREAS_SHORT}.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href="#quote-section"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-bold rounded-lg shadow-lg shadow-black/20 hover:-translate-y-0.5 transition-all"
              >
                Get a Free Quote <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/10 text-white font-bold rounded-lg border border-white/25 hover:bg-white/15 transition-colors"
              >
                <Phone className="w-4 h-4 text-accent" /> Call {BUSINESS_INFO.phone}
              </a>
            </div>

            <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
              {TRUST_POINTS.map(({ icon: Icon, title, sub }) => (
                <li key={title} className="flex items-center gap-2.5">
                  <span className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-accent" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-sm font-bold text-white">{title}</span>
                    <span className="block text-[11px] text-primary-foreground/65">{sub}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="absolute -bottom-4 -right-4 left-8 top-8 rounded-xl bg-accent/80 pointer-events-none" />
            <div className="relative rounded-xl overflow-hidden shadow-2xl aspect-[4/3.3] bg-secondary">
              <img
                src="/images/commercial-cleaning-hero-clarksville-tn.jpg"
                alt="Bright, freshly cleaned commercial space with polished floors"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            {/* The owners asked for "a picture with two red headed sisters" (2026-12-09); this is the
                illustration of the two of them that they supplied, inset over the hero photo where people see it. */}
            <div className="absolute -bottom-6 left-4 sm:left-6 w-40 sm:w-60 lg:w-[280px] bg-card rounded-lg shadow-xl p-1.5 border border-border">
              <img
                src="/images/legacy-sisters-owners-illustration.webp"
                alt="Illustration of the two red-headed sisters who own Legacy Sisters, holding a spray bottle and a feather duster"
                width={1200}
                height={737}
                className="block w-full h-auto rounded-md"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {WORK_GALLERY.length > 0 && <WorkShowcaseGallery />}

      {/* New construction spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-xl overflow-hidden shadow-xl aspect-4/3 border border-border">
              <img
                src="/images/new-construction-cleaning-clarksville-tn.jpg"
                alt="Freshly cleaned kitchen in a newly built home near Clarksville, TN"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5 order-1 lg:order-2">
            <Eyebrow>Our specialty</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
              From Job Site to Move-In Ready
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Cleaning newly built homes is what we do best. When the crew packs up, we come in and
              take care of everything construction leaves behind, for builders, contractors and new
              homeowners.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {NEW_BUILD_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                to="/services/$slug"
                params={{ slug: "new-construction-cleaning" }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-bold rounded-lg text-sm hover:bg-primary/95"
              >
                New construction cleaning <ArrowRight className="w-4 h-4 text-accent" />
              </Link>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-secondary text-foreground font-bold rounded-lg text-sm border border-border"
              >
                <Phone className="w-4 h-4 text-accent" /> Builders: call {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <div className="flex justify-center">
            <Eyebrow icon={ClipboardList}>What we do</Eyebrow>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Cleaning Services for Homes &amp; Businesses
          </h2>
          <p className="text-muted-foreground">
            One owner-run team for new builds, workplaces, homes and the specialty jobs in between.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_SPECIALTIES.map((item) => (
            <Link
              key={item.id}
              to={servicePathForSpecialty(item.id)}
              className="group bg-card rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <ServiceImage
                  src={item.image}
                  alt={item.imageAlt ?? item.title}
                  label={item.title}
                  slug={item.id}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-primary/90 text-white text-[11px] font-bold px-3 py-1 rounded-md shadow">
                  {item.badge}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col gap-2.5">
                <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.summary}</p>
                <span className="mt-auto pt-2 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                  Learn more{" "}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground py-16 md:py-20">
        <DecorGrid className="opacity-70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <Eyebrow icon={Users}>Why choose us</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              A Local Team That Cleans It Right
            </h2>
            <p className="text-primary-foreground/75 leading-relaxed">
              Legacy Sisters is a family business, not a franchise. You deal directly with the owners,
              and every job is held to their standard.
            </p>
          </div>
          <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_US.map((item) => (
              <li key={item.title} className="bg-white/5 border border-white/10 rounded-xl p-5">
                <CheckCircle2 className="w-6 h-6 text-accent mb-3" />
                <h3 className="font-bold text-white mb-1">{item.title}</h3>
                <p className="text-sm text-primary-foreground/70 leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quote */}
      <section id="quote-section" className="scroll-mt-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-32">
            <Eyebrow icon={ClipboardList}>Get started</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
              Get a Free Cleaning Quote
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              New build, office, house or apartment: fill out the form and we'll get back to you
              with a quote. No obligation.
            </p>
            <div className="rounded-xl bg-secondary p-6 space-y-3 text-sm">
              <a
                href={PHONE_HREF}
                className="flex items-center gap-3 font-bold text-foreground hover:text-primary"
              >
                <span className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                  <Phone className="w-5 h-5 text-accent" />
                </span>
                Call {BUSINESS_INFO.phone}
              </a>
              <p className="flex items-center gap-3 text-foreground">
                <span className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </span>
                {AREAS_SHORT}
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <QuoteRequestForm />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <div className="flex justify-center">
            <Eyebrow icon={CalendarCheck}>Simple &amp; fast</Eyebrow>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">How It Works</h2>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="relative text-center bg-card border border-border rounded-xl p-8 shadow-xs"
            >
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-lg bg-accent text-accent-foreground font-bold flex items-center justify-center shadow">
                {i + 1}
              </span>
              <Icon className="w-10 h-10 text-primary mx-auto mb-4 mt-2" />
              <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Areas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl bg-primary text-primary-foreground p-8 sm:p-12">
          <DecorGrid className="opacity-70" />
          <div className="relative max-w-2xl space-y-3 mb-8">
            <Eyebrow icon={MapPin}>Where we clean</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Serving {AREA_PAGES.length} Towns in Middle Tennessee
            </h2>
            <p className="text-primary-foreground/75">
              Find cleaning services in your town. Don't see yours? Call us and we'll let you know
              if we can reach you.
            </p>
          </div>
          <ul className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {AREA_PAGES.map((area) => (
              <li key={area.slug}>
                <Link
                  to="/service-areas/$slug"
                  params={{ slug: area.slug }}
                  className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-lg px-4 py-3.5 font-bold text-sm text-white shadow-sm hover:bg-white/15 transition-all"
                >
                  <MapPin className="w-4 h-4 text-accent shrink-0" />
                  {area.city}, {area.state}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection faqs={HOME_FAQS} />
    </div>
  );
}
