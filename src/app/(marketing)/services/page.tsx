import Link from "next/link";
import { ServiceCard } from "@/components/site/service-card";
import { TrustBar } from "@/components/site/trust-bar";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/metadata";
import { ContactLinks } from "@/components/site/contact-links";
import { services } from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "All Services",
  description:
    "Browse concierge services for Napa and Sonoma visitors, including designated driver service, wine tastings, dinner reservations, lodging recommendations, and balloon rides.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main-content">
      <section className="section-shell py-8 md:py-12">
        <div className="hero-panel overflow-hidden rounded-[2rem] px-6 py-12 text-primary-foreground md:px-10 md:py-16">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="space-y-5">
              <span className="text-sm tracking-[0.28em] uppercase text-primary-foreground/70">
                Concierge Menu
              </span>
              <h1 className="font-display max-w-3xl text-5xl font-semibold text-balance md:text-6xl">
                Concierge services tailored to your visit to Wine Country.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-primary-foreground/80">
                We can assist with designated driver or luxury car service, suggested itineraries, wine tastings, dinner reservations, picnic options, grocery shopping for vacation lodging, marriage proposals at wineries, and recommendations for lodging, spa treatments, balloon rides, river excursions, and chef experiences. We can also arrange bike rentals and guided e-bike tours through Napa Valley, including Yountville, St. Helena, and Napa.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-white/12 bg-white/10 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-primary-foreground/70">Contact</p>
              <p className="mt-3 text-lg leading-8 text-primary-foreground/85">
                Call or email us today for a free quote on pricing.
              </p>
              <p className="mt-2 text-base">
                <ContactLinks />
              </p>
              <Button asChild variant="gold" className="mt-5 w-full">
                <Link href="/book">Send an inquiry</Link>
              </Button>
            </div>
          </div>
          <TrustBar className="mt-10 border-t border-white/10 pt-5 text-primary-foreground" />
        </div>
      </section>

      <section id="services" className="section-shell pb-16 pt-8 md:pb-24">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>
    </main>
  );
}
