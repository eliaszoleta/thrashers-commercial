import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { AREA_PAGES } from "../lib/seo-content";
import { breadcrumbJsonLd, pageHead } from "../lib/seo";
import { Breadcrumbs, QuoteSection, ServiceLinkGrid } from "../components/SeoSections";

export const Route = createFileRoute("/service-areas")({
  head: () =>
    pageHead({
      title: "Areas We Serve | Middle Tennessee Cleaning | Legacy Sisters",
      description:
        "Legacy Sisters Southern Cleaning Solutions serves Erin, Clarksville, Dickson, Dover, Waverly, McEwen and Cumberland City, Tennessee.",
      path: "/service-areas",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
        ]),
      ],
    }),
  component: ServiceAreasPage,
});

function ServiceAreasPage() {
  return (
    <div className="py-10 md:py-16 space-y-16 md:space-y-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Service Areas" }]} />
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight">
            Cleaning Service Areas in Middle Tennessee
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Legacy Sisters Southern Cleaning Solutions cleans newly built homes, businesses, houses and
            apartments in {AREA_PAGES.length} towns across Middle Tennessee. Choose your town to see
            what we offer there.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-4">
          {AREA_PAGES.map((area) => (
            <Link
              key={area.slug}
              to="/service-areas/$slug"
              params={{ slug: area.slug }}
              className="group bg-card border border-border rounded-2xl p-6 shadow-xs hover:shadow-md hover:border-accent/60 transition-all space-y-2"
            >
              <div className="flex items-center gap-2 text-accent">
                <MapPin className="w-5 h-5" />
                <span className="text-xs font-semibold uppercase tracking-widest">
                  {area.neighborhoods[0]}
                </span>
              </div>
              <h2 className="text-xl font-bold text-foreground group-hover:text-primary">
                {area.city}, {area.state}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {area.metaDescription}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                View {area.city} services <ArrowRight className="w-4 h-4 text-accent" />
              </span>
            </Link>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          Don't see your town? Call or request a quote and we'll let you know if we can reach you.
        </p>
      </section>

      <ServiceLinkGrid />

      <QuoteSection />
    </div>
  );
}
