import type { ReactNode } from "react";

import { ContactLinks } from "@/components/contact-links";
import { TagList } from "@/components/tag-list";
import { site, type Landing as LandingContent, type Metric, type Project } from "@/content/landings";

/** Role first, then place and dates on one quieter line. */
export function LandingMeta({ landing }: { landing: LandingContent }) {
  const where = [landing.location, landing.dates].filter(Boolean);

  if (!landing.role && where.length === 0) return null;

  return (
    <div className="mt-1">
      {landing.role && <p className="font-medium">{landing.role}</p>}
      {where.length > 0 && (
        <p className="text-label text-muted-foreground">{where.join(" · ")}</p>
      )}
    </div>
  );
}

/** Up to three results side by side: the number, then what it measures. */
export function MetricRow({ metrics }: { metrics: Metric[] }) {
  if (metrics.length === 0) return null;
  return (
    <dl className="grid grid-cols-[repeat(auto-fit,minmax(8.25rem,1fr))] gap-x-4 gap-y-4 border-t border-rule pt-4">
      {metrics.slice(0, 3).map((metric) => (
        <div key={metric.value + metric.label} className="flex flex-col-reverse justify-end gap-1">
          <dt className="text-label text-muted-foreground">{metric.label}</dt>
          <dd className="font-display text-metric">{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A project's name, date, and status, shared by the Ride and Dry Land. */
export function ProjectHeading({ project }: { project: Project }) {
  return (
    <>
      <h3 className="font-medium">{project.name}</h3>
      <p className="text-label text-muted-foreground">
        {project.status ? `${project.dates} · ${project.status}` : project.dates}
      </p>
    </>
  );
}

/** Sets each figure in a sentence a step heavier, so the numbers can be scanned. */
function withFigures(text: string, values: string[]): ReactNode[] {
  const found = values.filter((value) => text.includes(value));
  if (found.length === 0) return [text];
  const escaped = found.map((value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(new RegExp(`(${escaped.join("|")})`)).map((part, index) =>
    found.includes(part) ? (
      <strong key={index} className="font-medium text-foreground">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

/** Everything a landing holds beyond its card summary, for Dry Land. */
export function LandingDetails({ landing }: { landing: LandingContent }) {
  const figures = landing.metrics.map((metric) => metric.value);
  return (
    <>
      {landing.bullets.length > 0 ? (
        <ul className="flex list-disc flex-col gap-2 pl-4 marker:text-border">
          {landing.bullets.map((bullet) => (
            <li key={bullet}>{withFigures(bullet, figures)}</li>
          ))}
        </ul>
      ) : (
        /* Lists speak for themselves, as on the Ride. */
        !landing.projects && !landing.skillGroups && <p>{landing.summary}</p>
      )}

      {landing.coursework && (
        <div>
          <h3 className="mb-2 font-medium">{site.labels.coursework}</h3>
          <TagList items={landing.coursework} />
        </div>
      )}

      {landing.projects?.map((project) => (
        <div key={project.name}>
          <ProjectHeading project={project} />
          <p className="mt-2">
            {withFigures(project.description, project.metrics.map((metric) => metric.value))}
          </p>
          <div className="mt-2">
            <TagList items={project.stack} />
          </div>
        </div>
      ))}

      {landing.skillGroups?.map((group) => (
        <div key={group.name}>
          <h3 className="mb-2 font-medium">{group.name}</h3>
          <TagList items={group.skills} />
        </div>
      ))}

      {landing.id === "harbor" && <ContactLinks />}
    </>
  );
}
