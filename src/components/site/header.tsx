"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, X, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactLinks } from "@/components/site/contact-links";
import { services, siteName } from "@/lib/site-data";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="border-b border-primary/10 bg-[#faf7f2]/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 min-h-16 py-2">
          <Link href="/" className="font-display text-sm sm:text-base lg:text-lg font-semibold text-primary leading-tight max-w-[11.5rem] sm:max-w-[16rem] lg:max-w-xs">
            {siteName}
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-sm tracking-[0.15em]">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">Home</Link>

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className="flex items-center gap-1 text-foreground hover:text-primary transition-colors"
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                Services <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
              </button>

              <div
                role="menu"
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[900px] bg-[#faf7f2] border border-primary/10 rounded-2xl shadow-2xl transition-all duration-200 ${servicesOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"}`}
              >
                <div className="p-6 grid grid-cols-[1fr_220px] gap-4">
                  <div className="grid grid-cols-2 gap-1">
                    {services.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        role="menuitem"
                        className="group/item flex flex-col gap-0.5 rounded-xl px-3 py-2.5 hover:bg-primary/5 transition-colors"
                        onClick={() => setServicesOpen(false)}
                      >
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground group-hover/item:text-primary transition-colors">
                          {svc.name}
                        </span>
                        <span className="text-[11px] text-muted-foreground leading-snug">{svc.hook}</span>
                      </Link>
                    ))}
                  </div>

                  <div className="border-l border-primary/10 pl-5 flex flex-col justify-center gap-4">
                    <div>
                      <p className="font-display text-base font-semibold text-primary leading-snug">
                        Call or email us today for a free quote on pricing.
                      </p>
                      <ContactLinks stacked className="mt-1 text-xs text-muted-foreground" />
                    </div>
                    <Button asChild size="sm" className="w-full" onClick={() => setServicesOpen(false)}>
                      <Link href="/book">Send an inquiry</Link>
                    </Button>
                    <Link
                      href="/services"
                      className="text-xs text-center text-primary hover:underline"
                      onClick={() => setServicesOpen(false)}
                    >
                      View all services
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link href="/#contact" className="text-foreground hover:text-primary transition-colors">Contact</Link>
            <Link href="/book" className="text-foreground hover:text-primary transition-colors">Inquire</Link>
          </nav>

          <Button asChild className="hidden lg:inline-flex">
            <Link href="/book">Contact us</Link>
          </Button>

          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-primary/10 bg-[#faf7f2] px-4 py-4 space-y-1">
          <Link href="/" className="block px-3 py-2 text-sm uppercase tracking-wider text-foreground hover:text-primary" onClick={() => setMobileOpen(false)}>Home</Link>
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Services</div>
          {services.map((svc) => (
            <Link
              key={svc.slug}
              href={`/services/${svc.slug}`}
              className="block px-6 py-2 text-sm text-foreground hover:text-primary"
              onClick={() => setMobileOpen(false)}
            >
              {svc.name}
            </Link>
          ))}
          <div className="pt-2 border-t border-primary/10">
            <Link href="/#contact" className="block px-3 py-2 text-sm uppercase tracking-wider text-foreground hover:text-primary" onClick={() => setMobileOpen(false)}>Contact</Link>
            <ContactLinks stacked className="px-3 py-2 text-sm text-primary" linkClassName="block" />
            <Link href="/book" className="block px-3 py-2 text-sm uppercase tracking-wider text-foreground hover:text-primary" onClick={() => setMobileOpen(false)}>Inquire</Link>
          </div>
          <div className="pt-2">
            <Button asChild className="w-full">
              <Link href="/book" onClick={() => setMobileOpen(false)}>Contact us</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
