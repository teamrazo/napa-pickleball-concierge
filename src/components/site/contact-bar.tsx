import { ContactLinks } from "@/components/site/contact-links";

export function ContactBar() {
  return (
    <div className="border-t border-primary/10 bg-[#faf7f2] px-4 py-2 text-center text-sm text-primary">
      <ContactLinks className="justify-center" linkClassName="text-primary" />
    </div>
  );
}
