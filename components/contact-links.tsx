import { CopyEmail } from "@/components/copy-email";
import { ResumeLink } from "@/components/resume-link";
import { buttonStyles } from "@/components/ui/button-styles";
import { site } from "@/content/landings";

/** The Harbor's actions, on the Ride and Dry Land alike. The address is always
    readable, so nobody has to press a button to learn it. */
export function ContactLinks() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <a
          href={`mailto:${site.email}`}
          className="inline-flex min-h-11 items-center font-display text-lead break-all text-foreground"
        >
          {site.email}
        </a>
        <CopyEmail email={site.email} labels={site.copyEmail} />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <ResumeLink variant="accent" />
        <a href={site.linkedin.href} className={buttonStyles.outline}>
          {site.linkedin.label}
        </a>
      </div>
    </div>
  );
}
