import type { CSSProperties } from "react";

import Link from "next/link";

import { LandingCardBody } from "@/components/landing-card-body";
import { LandingMeta } from "@/components/landing-details";
import { NameSwap } from "@/components/name-swap";
import { ResumeLink } from "@/components/resume-link";
import { Boat } from "@/components/ride/boat";
import { RideController } from "@/components/ride/ride-controller";
import { RouteMap, StopsBar } from "@/components/ride/route-map";
import { LandingSky, Sky } from "@/components/ride/sky";
import { ReflectionDefs } from "@/components/scenes/kit";
import { scenes } from "@/components/scenes/scenes";
import { SiteHeader } from "@/components/site-header";
import { buttonStyles } from "@/components/ui/button-styles";
import { Card } from "@/components/ui/card";
import { Landing } from "@/components/ui/landing";
import { landings, site } from "@/content/landings";
import { landingSky, landingStage } from "@/lib/ride";

/** The heading of the card at a landing, as the route map names it. */
function cardHeading(index: number) {
  const landing = landings[index];
  return landing.org ?? landing.dryTitle;
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

/**
 * The sections stay in normal document flow, so hash links, focus, and find on
 * page all work. On the full Ride their scenes and cards are pinned and moved
 * by RideController. Without it they read as a plain stacked page.
 */
export default function RidePage() {
  return (
    <>
      <SiteHeader current="ride" />
      <main id="main" className="flex-1">
        <Sky />
        <ReflectionDefs />
        <StopsBar />
        <Boat />
        <div id="ride" className="ride:-mt-19">
          {landings.map((landing, index) => {
            const Scene = scenes[landing.scene];
            const isShore = index === 0;
            const next = landings[index + 1];
            const stage = landingStage[landing.id];
            const edge =
              stage.side === "left" ? "ride:left-[max(2rem,6vw)]" : "ride:right-[max(2rem,6vw)]";
            /* On a phone the Shore's scene is a shorter band, so the name, the
               hero line, and both buttons fit the first screen. */
            const band = isShore ? "max-md:pt-[22svh]" : "max-md:pt-[40svh]";
            const sceneBand = isShore ? "max-md:h-[34svh]" : "max-md:h-[52svh]";
            const width = { wide: "ride:max-w-2xl", hero: "ride:max-w-xl", none: "ride:max-w-lg" }[
              stage.card ?? "none"
            ];

            return (
              <Landing
                key={landing.id}
                id={landing.id}
                className={`sky-${landingSky[landing.id]} relative isolate flex flex-col px-4 pb-12 ${band} max-md:bg-(--water-bottom) md:min-h-svh md:justify-center md:px-6 md:py-12 ride:static ride:isolation-auto ride:block ride:h-[110svh] ride:min-h-0 ride:bg-transparent ride:p-0 ride:last:h-svh`}
              >
                <Landing.Scene
                  className={`sky sky-${landingSky[landing.id]} max-md:bottom-auto ${sceneBand}`}
                  style={{ "--landing": index, "--focus": stage.focus } as CSSProperties}
                >
                  <LandingSky
                    stop={landingSky[landing.id]}
                    index={index}
                    last={landings.length - 1}
                  />
                  <Scene />
                </Landing.Scene>
                <Landing.Card
                  className={`mx-auto w-full max-w-xl not-ride:lg:mx-[6vw] ${stage.side === "left" ? "not-ride:lg:self-start" : "not-ride:lg:self-end"} ride:fixed ride:top-1/2 ${edge} ride:z-30 ride:mx-0 ${width} ride:-translate-y-[calc(50%+0.5rem)] ${
                    isShore ? "" : "ride:opacity-0"
                  }`}
                >
                  <Card.Header>
                    {isShore && <p className="mb-2 font-medium text-accent">{site.role}</p>}
                    <Landing.Title as={isShore ? "h1" : "h2"}>
                      {isShore ? <NameSwap /> : landing.dryTitle}
                    </Landing.Title>
                    {!isShore && <LandingMeta landing={landing} />}
                  </Card.Header>
                  <Card.Body>
                    <Landing.Body>
                      {isShore ? (
                        <>
                          <p className="max-w-xl text-lead">{landing.summary}</p>
                          <p className="max-w-xl text-muted-foreground">{site.intro}</p>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                            <a href={`#${next.id}`} data-cast-off className={buttonStyles.accent}>
                              {site.actions.castOff}
                              <Arrow />
                            </a>
                            <Link href="/dry-land" className={buttonStyles.outline}>
                              {site.actions.plain}
                            </Link>
                            <ResumeLink variant="link" label={site.actions.resume} />
                          </div>
                          <p className="hidden text-label text-muted-foreground ride:block">
                            {site.ride.hint}
                          </p>
                        </>
                      ) : (
                        <>
                          <LandingCardBody landing={landing} />
                          {next && (
                            <a
                              href={`#${next.id}`}
                              className={`${buttonStyles.link} -mb-2 hidden self-end ride:inline-flex`}
                            >
                              {site.ride.next}: {cardHeading(index + 1)}
                              <Arrow />
                            </a>
                          )}
                        </>
                      )}
                    </Landing.Body>
                  </Card.Body>
                </Landing.Card>
              </Landing>
            );
          })}
        </div>
        <RouteMap />
        <RideController />
      </main>
    </>
  );
}
