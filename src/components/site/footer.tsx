import Link from "next/link";
import { ConciergeForm } from "@/components/site/concierge-form";
import { contactEmail, services } from "@/lib/site-data";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/#contact", label: "Contact" },
  { href: "/book", label: "Inquire" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="mt-12 border-t border-primary/10 bg-[#2c2c2c] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:items-start">
          <div className="space-y-5">
            <Link href="/" className="font-display text-3xl font-semibold text-[#C9A84C]">
              Napa Concierge
            </Link>
            <p className="max-w-xs text-base leading-7 text-white/65">
              Concierge services for guests visiting Napa and Sonoma Valleys, with over 17 years of experience.
            </p>
            <div className="space-y-1.5 text-sm text-white/55">
              <p className="text-white/80">Guest contact email</p>
              <p>
                <a className="text-[#C9A84C] underline-offset-4 hover:underline" href={`mailto:${contactEmail}`}>
                  {contactEmail}
                </a>
              </p>
              <p>Call or email us today for a free quote on pricing.</p>
            </div>
            <nav className="flex flex-wrap gap-4 text-sm text-white/55">
              {footerLinks.map((link) => (
                <Link key={link.href} href={link.href} className="hover:text-[#C9A84C] transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
            <p className="text-sm text-white/35">
              &copy; {new Date().getFullYear()} Napa Concierge. All rights reserved.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-xs uppercase tracking-widest text-[#C9A84C]">Our Services</p>
            <nav className="space-y-2">
              {services.map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`} className="block text-sm text-white/55 hover:text-[#C9A84C] transition-colors">
                  {service.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-widest text-[#C9A84C] mb-1">Quick inquiry</p>
            <ConciergeForm service="general-inquiry" compact />
          </div>
        </div>
      </div>
    </footer>
  );
}
