import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, CalendarCheck, HardHat, Phone, Users } from "lucide-react";
import { BUSINESS_INFO, PHONE_HREF } from "../lib/business-data";
import { BUSINESS_ID, breadcrumbJsonLd, pageHead } from "../lib/seo";
import { absoluteUrl } from "../lib/site-config";
import {
  AreaLinkList,
  Breadcrumbs,
  DecorGrid,
  QuoteSection,
  ServiceLinkGrid,
} from "../components/SeoSections";

const ABOUT_IMAGE = "/images/new-construction-cleaning-clarksville-tn.jpg";
// Drawn illustration of the two sisters (the owners asked for "a picture with two red headed sisters",
// 2026-12-09). It's a drawing on purpose: never a stock or AI photo passed off as them. Swap in a real
// photo of Lisa and Michelle when they send one. Kept off the share image (ABOUT_IMAGE) since social
// sites don't show SVGs.
const SISTERS_IMAGE = "/images/legacy-sisters-illustration.svg";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About Us | Legacy Sisters Southern Cleaning Solutions, Tennessee",
      description:
        "Legacy Sisters Southern Cleaning Solutions is two sisters, Lisa Thrasher and Michelle Roden, cleaning newly built homes and businesses in Erin, Clarksville, Dickson and nearby.",
      path: "/about",
      image: ABOUT_IMAGE,
      imageAlt: "Freshly cleaned kitchen in a newly built home",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: absoluteUrl("/about"),
          name: "About Legacy Sisters Southern Cleaning Solutions",
          about: { "@id": BUSINESS_ID },
        },
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]),
      ],
    }),
  component: AboutPage,
});

// Written from what the owners told us ("2 sisters cleaning newly built homes") -- no invented
// history, years in business or quotes. Add their own story here once they send it.
const VALUES = [
  {
    icon: Users,
    title: "Owner-run",
    text: "Lisa and Michelle own the business and do the work, so you always know who's cleaning.",
  },
  {
    icon: HardHat,
    title: "New construction know-how",
    text: "Cleaning newly built homes is our specialty, from drywall dust to window stickers.",
  },
  {
    icon: BadgeCheck,
    title: "Thorough, start to finish",
    text: "We work through every room in order, so nothing gets skipped.",
  },
  {
    icon: CalendarCheck,
    title: "Built around your schedule",
    text: "Closing dates, business hours, move-out deadlines: we plan around them.",
  },
];

function AboutPage() {
  return (
    <div className="py-10 md:py-16 space-y-16 md:space-y-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About" }]} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="eyebrow flex items-center gap-2 text-accent text-sm">
              <Users className="w-4 h-4" />
              Our story
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground leading-tight">
              Two Sisters, One Standard of Clean
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Legacy Sisters Southern Cleaning Solutions is sisters {BUSINESS_INFO.owners[0]} and{" "}
              {BUSINESS_INFO.owners[1]}. Our specialty is cleaning newly built homes, and we also
              clean offices, houses, apartments, carpet, tile and dryer vents across
              Erin, Clarksville, Dickson, Dover, Waverly, McEwen and Cumberland City.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#quote-form"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-accent text-accent-foreground font-bold rounded-lg shadow-lg shadow-black/10"
              >
                Get a Free Quote
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-secondary text-foreground font-bold rounded-lg hover:text-primary"
              >
                <Phone className="w-4 h-4 text-accent" /> Call {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden ring-4 ring-accent/30 shadow-xl aspect-4/3">
              <img
                src={SISTERS_IMAGE}
                alt="Illustration of two red-headed sisters holding a spray bottle and a feather duster"
                width={800}
                height={600}
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary text-primary-foreground py-16">
        <DecorGrid className="opacity-60" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Meet the Owners</h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed">
              Legacy Sisters is owner-run, so you deal directly with the two sisters who own the
              business.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {BUSINESS_INFO.owners.map((name) => (
              <li
                key={name}
                className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-6"
              >
                <span
                  aria-hidden="true"
                  className="w-14 h-14 rounded-lg bg-accent text-accent-foreground font-display text-xl font-extrabold flex items-center justify-center shrink-0"
                >
                  {name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
                <span>
                  <span className="block text-lg font-bold text-white">{name}</span>
                  <span className="block text-sm text-primary-foreground/70">
                    Co-owner, {BUSINESS_INFO.name}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <p className="eyebrow flex items-center justify-center gap-2 text-accent text-sm">
            <BadgeCheck className="w-4 h-4" />
            How we work
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            What You Can Count On
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="bg-card p-6 rounded-xl border border-border shadow-xs space-y-3"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                <Icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <ServiceLinkGrid title="How We Can Help" />

      <AreaLinkList title="Where We Clean" />

      <QuoteSection heading="Tell Us About Your Project" />
    </div>
  );
}
