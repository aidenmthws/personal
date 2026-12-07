import { site } from "@/content/landings";
import { resumeIsPublished } from "@/lib/resume";

import { buttonStyles } from "./ui/button-styles";

type ResumeLinkProps = { variant: keyof typeof buttonStyles; label?: string };

export function ResumeLink({ variant, label = site.resume.label }: ResumeLinkProps) {
  if (!resumeIsPublished()) {
    return (
      <p className="basis-full">
        {site.resume.missingNote}{" "}
        <a href={`mailto:${site.email}`} className="inline-block py-2.5">
          {site.resume.missingAction}
        </a>
      </p>
    );
  }

  return (
    <a href={site.resume.href} download className={buttonStyles[variant]}>
      {label}
    </a>
  );
}
