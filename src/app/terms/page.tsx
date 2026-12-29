import { buildMetadata } from "@/lib/metadata";
import { ContactLinks } from "@/components/site/contact-links";
import { siteName } from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description:
    "Terms of service for Napa Sonoma Wine Country Concierge covering inquiry handling, service coordination, and third-party experience providers.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main id="main-content" className="section-shell py-12 md:py-16">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-primary/10 bg-white/85 p-8 md:p-12">
        <div className="mb-8 space-y-4">
          <span className="text-sm tracking-[0.28em] text-primary uppercase">Terms of Service</span>
          <h1 className="font-display text-4xl font-semibold text-balance md:text-5xl">
            Concierge recommendations are arranged for you, with final availability confirmed after you contact us.
          </h1>
        </div>
        <div className="prose-copy space-y-6">
          <p>
            {siteName} provides planning support, local recommendations, and booking coordination
            for Napa and Sonoma Wine Country experiences. Submitting an inquiry does not guarantee a reservation until availability
            is confirmed and any required booking steps are completed.
          </p>
          <p>
            Concierge services may involve outside providers such as transportation companies, wineries,
            restaurants, lodging, and activity partners. Pricing, availability, cancellation policies, and
            service delivery remain subject to each provider&apos;s terms. Contact us for pricing.
          </p>
          <p>
            For questions about these terms or a current inquiry, email or call us at{" "}
            <ContactLinks linkClassName="text-primary" />
            .
          </p>
        </div>
      </div>
    </main>
  );
}
