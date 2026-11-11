import { ContactLinks } from "@/components/contact-links";
import { MetricRow, ProjectHeading } from "@/components/landing-details";
import { NetCatch } from "@/components/net-catch";
import { SkillJars } from "@/components/skill-jars";
import { TagList } from "@/components/tag-list";
import { landings, site, type Landing as LandingContent } from "@/content/landings";

/* Kept apart from landing-details.tsx, which Dry Land imports, so Dry Land never
   downloads the Ride's interactive pieces. */

/** The route stops where each skill was used. */
function skillStops(skills: string[]) {
  return Object.fromEntries(
    skills.map((skill) => [
      skill,
      landings.flatMap((item, index) => (item.skills.includes(skill) ? [index] : [])),
    ]),
  );
}

/** A Ride card's content. Full bullets stay on Dry Land. */
export function LandingCardBody({ landing }: { landing: LandingContent }) {
  /* Lists speak for themselves, so those cards skip the summary. */
  const showsSummary = !landing.projects && !landing.skillGroups;

  return (
    <>
      {showsSummary && <p>{landing.summary}</p>}

      {landing.catch ? (
        <NetCatch labels={site.net} results={landing.catch}>
          <MetricRow metrics={landing.metrics} />
        </NetCatch>
      ) : (
        <MetricRow metrics={landing.metrics} />
      )}

      {landing.coursework && <TagList items={landing.coursework} />}

      {landing.projects?.map((project) => (
        <div key={project.name}>
          <ProjectHeading project={project} />
          <p className="mt-1">{project.summary}</p>
          <div className="mt-1">
            <TagList items={project.stack} />
          </div>
        </div>
      ))}

      {landing.skillGroups && (
        <SkillJars
          groups={landing.skillGroups}
          stops={skillStops(landing.skillGroups.flatMap((group) => group.skills))}
          landingTitles={landings.map((item) => item.org ?? item.dryTitle)}
          labels={site.spices}
        />
      )}

      {landing.id === "harbor" && <ContactLinks />}
    </>
  );
}
