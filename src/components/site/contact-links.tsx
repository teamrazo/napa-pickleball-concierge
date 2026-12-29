import { contactEmail, contactPhoneDisplay, contactPhoneTel } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type ContactLinksProps = {
  className?: string;
  linkClassName?: string;
  stacked?: boolean;
};

export function ContactLinks({ className, linkClassName, stacked = false }: ContactLinksProps) {
  return (
    <span className={cn(stacked ? "flex flex-col gap-1" : "inline-flex flex-wrap items-center gap-x-3 gap-y-1", className)}>
      <a className={cn("underline-offset-4 hover:underline", linkClassName)} href={`mailto:${contactEmail}`}>
        {contactEmail}
      </a>
      <a className={cn("underline-offset-4 hover:underline", linkClassName)} href={`tel:${contactPhoneTel}`}>
        {contactPhoneDisplay}
      </a>
    </span>
  );
}
