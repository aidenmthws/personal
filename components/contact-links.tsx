import { ResumeLink } from "@/components/resume-link";
import { buttonStyles } from "@/components/ui/button-styles";
import { site } from "@/content/landings";

/** The Harbor's actions, on the Ride and Dry Land alike. The address is always
    readable, so nobody has to press a button to learn it. */
export function ContactLinks() {
  return (
    <div className="flex flex-col gap-4">
      <a
        href={`mailto:${site.email}`}
        className="inline-flex min-h-11 items-center self-start font-display text-lead break-all text-foreground"
      >
        {site.email}
      </a>
      <div className="flex flex-wrap items-center gap-4">
        <ResumeLink variant="accent" />
        <a href={site.linkedin.href} className={buttonStyles.outline}>
          {site.linkedin.label}
        </a>
      </div>
    </div>
  );
}
