import Link from "next/link";
import Image from "next/image";
import { CalendarCheck, MapPin, Users, Wine, Car, UtensilsCrossed, Home, Wind } from "lucide-react";
import { JsonLd } from "@/components/site/json-ld";
import { ConciergeForm } from "@/components/site/concierge-form";
import { ServiceCard } from "@/components/site/service-card";
import { TrustBar } from "@/components/site/trust-bar";
import { MorphingBg } from "@/components/site/morphing-bg";
import { ParallaxHero } from "@/components/site/parallax-hero";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/metadata";
import { contactEmail, services, siteUrl } from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "Napa & Sonoma Wine Country Concierge",
  description:
    "Concierge services for guests visiting Napa and Sonoma Valleys, with over 17 years of experience. Contact us today for a free quote on pricing.",
  path: "/",
});

const outcomeItems = [
  {
    icon: CalendarCheck,
    headline: "Over 17 years in Napa and Sonoma",
    body: "We are a concierge services company with over 17 years of experience in the Napa and Sonoma Valleys.",
  },
  {
    icon: MapPin,
    headline: "Tailored to your visit",
    body: "We provide concierge services tailored to your requests and goals when you visit Wine Country in Northern California.",
  },
  {
    icon: Users,
    headline: "One concierge contact",
    body: "Email us with your dates, group, and plans. We will help with bookings, recommendations, and a free quote on pricing.",
  },
];

const serviceHighlights = [
  {
    icon: Car,
    label: "Designated Driver and Luxury Car Service",
    desc: "Designated driver service or luxury car services, plus suggested itineraries for your group.",
    href: "/services/car-services",
  },
  {
    icon: Wine,
    label: "Wine Tasting Bookings",
    desc: "We take care of wine tasting bookings for your visit.",
    href: "/services/wine-tastings",
  },
  {
    icon: UtensilsCrossed,
    label: "Dinner and Picnic Bookings",
    desc: "Dinner reservations and picnic options arranged for your group.",
    href: "/services/dinner-reservations",
  },
  {
    icon: Home,
    label: "Vacation Lodging Help",
    desc: "Grocery shopping for your vacation lodging, plus chef experiences at your Airbnb or VRBO.",
    href: "/services/grocery-shopping",
  },
  {
    icon: Wind,
    label: "Balloon Rides",
    desc: "A wonderful balloon ride for one, two, or many guests in the Napa Valley.",
    href: "/services/balloon-rides",
  },
  {
    icon: MapPin,
    label: "Lodging, Spa, and River Recommendations",
    desc: "Recommendations for lodging, spa treatments, and river excursions.",
    href: "/services/lodging-recommendations",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Napa & Sonoma Wine Country Concierge",
    email: contactEmail,
    url: siteUrl,
    description:
      "Concierge services for guests visiting Napa and Sonoma Valleys, with over 17 years of experience.",
    areaServed: ["Napa Valley", "Sonoma County"],
    serviceArea: {
      "@type": "Place",
      name: "Napa Valley and Sonoma Wine Country",
    },
  };

  return (
    <main id="main-content">
      <JsonLd data={jsonLd} />

      {/* HERO */}
      <section className="py-8 md:py-12">
        <div className="hero-panel soft-ring overflow-hidden text-primary-foreground min-h-[92vh] relative">
          <MorphingBg />
          <div className="grid gap-10 px-6 py-10 md:px-10 md:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-14">
            <ParallaxHero>
              <div className="fade-up space-y-7">
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs tracking-[0.3em] uppercase">
                  Napa &amp; Sonoma Wine Country Concierge
                </span>
                <div className="space-y-5">
                  <h1 className="kinetic-text font-display max-w-3xl text-5xl font-semibold text-balance md:text-7xl">
                    Concierge services for your visit to Napa and Sonoma.
                  </h1>
                  <p className="max-w-2xl text-lg leading-8 text-primary-foreground/80 md:text-xl">
                    We are a concierge services company with over 17 years of experience in the Napa and Sonoma Valleys. We provide concierge services tailored to your requests and goals when you visit Wine Country in Northern California.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button asChild size="lg" variant="gold" className="btn-shimmer btn-bounce">
                    <Link href="/book">Contact us for a free quote</Link>
                  </Button>
                  <Button asChild size="lg" variant="soft">
                    <Link href="/services">Explore All Services</Link>
                  </Button>
                </div>
                <p className="text-sm text-primary-foreground/80">
                  Guest email:{" "}
                  <a className="underline underline-offset-4" href={`mailto:${contactEmail}`}>
                    {contactEmail}
                  </a>
                </p>
              </div>
            </ParallaxHero>
            <div className="fade-up rounded-[1.75rem] bg-[#faf7f2]/95 border border-white/30 shadow-2xl shadow-black/20 p-4 text-foreground backdrop-blur-sm">
              <ConciergeForm service="general-inquiry" dark />
            </div>
          </div>
          <TrustBar className="border-t border-white/10 px-6 py-5 text-primary-foreground md:px-14" />
        </div>
      </section>

      {/* OUTCOMES STRIP */}
      <section className="section-shell py-10 md:py-14 scroll-morph">
        <div className="grid gap-6 sm:grid-cols-3">
          {outcomeItems.map((item) => (
            <div
              key={item.headline}
              className="glass-card rounded-2xl px-6 py-6 flex items-start gap-4"
            >
              <div className="rounded-xl bg-primary/10 p-3 shrink-0">
                <item.icon className="size-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold mb-1">{item.headline}</h3>
                <p className="text-sm text-muted-foreground leading-6">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="section-shell py-12 md:py-20 scroll-morph">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-5">
            <span className="text-sm tracking-[0.28em] text-primary uppercase">About our company</span>
            <h2 className="font-display text-4xl font-semibold text-balance md:text-5xl">
              Tailored concierge help for your Wine Country visit.
            </h2>
            <p className="text-lg leading-8 text-muted-foreground">
              We can assist you with a driving company, whether it be designated driver service or luxury car services. We also assist with suggested itineraries tailored to your group&apos;s likes and requests.
            </p>
            <p className="text-lg leading-8 text-muted-foreground">
              We can take care of your bookings for wine tastings, dinner reservations, picnic options, grocery shopping for your vacation lodging, marriage proposals at wineries, and more. We have recommendations for lodging, spa treatments, balloon rides, river excursions, and chef experiences at your Airbnb or VRBO.
            </p>
            <p className="text-lg leading-8 text-muted-foreground">
              Call or email us today for a free quote on pricing. We look forward to making your visit a memorable and enjoyable one. Cheers.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative rounded-2xl overflow-hidden h-52 col-span-2">
              <Image
                src="/images/hero-vineyard.jpg"
                alt="Vineyard rows and hills across Wine Country"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden h-40">
              <Image
                src="/images/wine-tasting.jpg"
                alt="Guests tasting grapes in a vineyard"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden h-40">
              <Image
                src="/images/guest-wisconsin.jpg"
                alt="Guests posing in a vineyard with yellow wildflowers"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE HIGHLIGHTS GRID */}
      <section className="section-shell py-12 md:py-16 scroll-morph">
        <div className="mb-10 space-y-4 max-w-2xl">
          <span className="text-sm tracking-[0.28em] text-primary uppercase">What we arrange</span>
          <h2 className="font-display text-4xl font-semibold text-balance md:text-5xl">
            Bookings, recommendations, and itineraries for your stay.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {serviceHighlights.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="glass-card rounded-2xl p-6 flex gap-4 items-start card-lift group"
            >
              <div className="rounded-xl bg-primary/10 p-3 shrink-0">
                <item.icon className="size-5 text-primary" />
              </div>
              <div className="space-y-1">
                <p className="font-display font-semibold text-base group-hover:text-primary transition-colors">{item.label}</p>
                <p className="text-sm text-muted-foreground leading-6">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SERVICES BENTO GRID */}
      <section id="services" className="section-shell py-12 md:py-20 scroll-morph">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-4">
            <span className="text-sm tracking-[0.28em] text-primary uppercase">Full service menu</span>
            <h2 className="font-display text-4xl font-semibold text-balance md:text-5xl">
              Concierge services for Napa and Sonoma guests.
            </h2>
          </div>
          <Button asChild variant="outline" className="btn-bounce shrink-0">
            <Link href="/services">See the full concierge menu</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
          {services.map((service, i) => (
            <div
              key={service.slug}
              className={i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}
            >
              <ServiceCard service={service} className="h-full" />
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-shell py-12 md:py-20 scroll-morph">
        <div className="glass-card rounded-[2rem] px-6 py-10 md:px-10 md:py-12">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-4">
              <span className="text-sm tracking-[0.28em] text-primary uppercase">Contact</span>
              <h2 className="font-display text-4xl font-semibold text-balance md:text-5xl">
                Call or email us today for a free quote on pricing.
              </h2>
              <p className="text-lg leading-8 text-muted-foreground">
                Guests can reach our concierge team by email. Tell us your dates, group size, and what you would like help arranging.
              </p>
              <p className="text-xl font-semibold">
                <a className="text-primary underline-offset-4 hover:underline" href={`mailto:${contactEmail}`}>
                  {contactEmail}
                </a>
              </p>
            </div>
            <div className="rounded-2xl border border-primary/10 bg-white/80 p-6">
              <ConciergeForm service="general-inquiry" dark />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-shell pb-16 pt-4 md:pb-24 scroll-morph">
        <div className="hero-panel overflow-hidden rounded-[2rem] px-6 py-12 text-primary-foreground md:px-10 relative">
          <MorphingBg />
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="space-y-4">
              <h2 className="font-display text-4xl font-semibold text-balance md:text-5xl">
                Call or email us today for a free quote on pricing.
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-primary-foreground/80">
                We look forward to making your visit a memorable and enjoyable one. Cheers.
              </p>
              <p className="text-base">
                <a className="underline underline-offset-4" href={`mailto:${contactEmail}`}>
                  {contactEmail}
                </a>
              </p>
            </div>
            <Button asChild size="lg" variant="gold" className="btn-bounce shrink-0">
              <Link href="/book">Send a concierge inquiry</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
