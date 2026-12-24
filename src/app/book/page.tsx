import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { ConciergeForm } from "@/components/site/concierge-form";
import { TrustBar } from "@/components/site/trust-bar";
import { contactEmail } from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "Contact the Concierge",
  description: "Call or email us today for a free quote on pricing. Tell us what you would like help arranging for your Napa and Sonoma visit.",
  path: "/book",
});

const guarantees = [
  "Over 17 years of experience in Napa and Sonoma Valleys",
  "Services tailored to your requests and goals",
  "Contact us for pricing and promotions",
];

export default function BookPage() {
  return (
    <main id="main-content">
      <section className="relative min-h-[100dvh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-vineyard.jpg"
            alt="Vineyard rows and hills across Wine Country"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/75 to-black/80" />
          <div
            className="absolute inset-0 opacity-25"
            style={{
              background:
                "radial-gradient(circle at 75% 20%, rgba(201,168,76,0.5), transparent 50%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl w-full px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6">
              <p className="text-xs uppercase tracking-widest text-[#C9A84C]">Napa and Sonoma Wine Country Concierge</p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
                Call or email us today for a free quote on pricing.
              </h1>
              <p className="text-lg text-white/80 leading-relaxed">
                Tell our team what you have in mind: designated driver or luxury car service, wine tastings, dinner reservations, grocery shopping for your vacation lodging, or recommendations for balloon rides, river excursions, and chef experiences.
              </p>
              <p className="text-lg">
                <a className="text-[#C9A84C] underline underline-offset-4" href={`mailto:${contactEmail}`}>
                  {contactEmail}
                </a>
              </p>
              <ul className="space-y-3 text-sm text-white/75">
                {guarantees.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-[#C9A84C] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/15 bg-black/35 backdrop-blur p-6 lg:p-8">
              <p className="text-xs uppercase tracking-widest text-[#C9A84C] mb-1">Get in touch</p>
              <h2 className="font-display text-xl font-semibold text-white mb-5">Plan my Wine Country experience</h2>
              <ConciergeForm service="general-inquiry" />
            </div>
          </div>
        </div>

        <TrustBar
          className="absolute bottom-0 inset-x-0 border-t border-white/10 bg-black/25 px-6 py-4 text-white"
          items={["Napa and Sonoma Wine Country", "Over 17 years of experience", "Contact us for pricing"]}
        />
      </section>
    </main>
  );
}
