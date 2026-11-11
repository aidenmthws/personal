import { AmbientToggle } from "@/components/ride/ambient-toggle";
import { BarTip } from "@/components/ride/bar-tip";
import { landings, site, type Landing } from "@/content/landings";
import { ROUTE_HEIGHT, ROUTE_STEP, routePoint } from "@/lib/ride";

/** What a stop holds, in a recruiter's words: the employer or the plain heading. */
function stopLabel(landing: Landing) {
  return landing.org ?? (landing.dryTitle === site.name ? landing.title : landing.dryTitle);
}

/** The river runs from the first stop to the last, and no further. */
function riverPath() {
  const stops = landings.map((_, index) => routePoint(index));
  const body = stops
    .slice(1)
    .map((point, index) => {
      const before = stops[index];
      const midX = (before.x + point.x) / 2;
      return `C${midX} ${before.y} ${midX} ${point.y} ${point.x} ${point.y}`;
    })
    .join("");
  return `M${stops[0].x} ${stops[0].y}${body}`;
}

/** Where the visitor is: the stop's name and its place in the nine. RideController keeps it current. */
function Here({ className = "" }: { className?: string }) {
  return (
    <p aria-hidden="true" className={className}>
      <span data-here-name className="block truncate font-medium text-foreground">
        {stopLabel(landings[0])}
      </span>
      <span className="block text-label whitespace-nowrap text-muted-foreground">
        <span data-here-count>1</span> {site.ride.of} {landings.length}
      </span>
    </p>
  );
}

/**
 * The Ride's map: a river with a dot per landing and a boat on it, pinned to the
 * bottom of the screen. It always says where the visitor is. Stops are real
 * links, and it comes after the landings in the page, so Tab reaches the cards
 * first.
 */
export function RouteMap() {
  const width = ROUTE_STEP * landings.length;
  return (
    <div
      data-route-bar
      className="card-lift fixed bottom-4 left-1/2 z-40 hidden w-max -translate-x-1/2 items-center gap-2 rounded-sm border-keyline border-border bg-background pl-4 ride:flex"
    >
      <Here className="w-40 leading-tight" />
      <nav aria-label={site.ride.routeLabel}>
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${width} ${ROUTE_HEIGHT}`}
            width={width}
            height={ROUTE_HEIGHT}
            className="absolute inset-0"
          >
            <path d={riverPath()} fill="none" stroke="#1f7a74" strokeWidth="3" strokeLinecap="round" />
          </svg>
          {/* Each stop is ROUTE_STEP by ROUTE_HEIGHT in pixels, not rem, so the
              dots, the river, and the boat marker stay in line whatever the
              root font size. */}
          <ol className="route-stops relative flex">
            {landings.map((landing, index) => {
              const label = stopLabel(landing);
              return (
                <li key={landing.id} className="relative">
                  <a
                    href={`#${landing.id}`}
                    data-route-dot={index}
                    data-label={label}
                    aria-current={index === 0 ? "location" : undefined}
                    className="route-stop group relative flex h-[44px] w-[64px] items-center justify-center no-underline"
                  >
                    {/* A dot on the river. It grows when pointed at, and turns
                        red when a skill lights this landing. */}
                    <span
                      aria-hidden="true"
                      className="route-dot absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-foreground bg-background group-hover:scale-150 group-focus-visible:scale-150 group-aria-[current=location]:bg-foreground group-data-lit:scale-175 group-data-lit:border-accent group-data-lit:bg-accent"
                      style={{ left: "50%", top: routePoint(index).y }}
                    />
                    <span className="route-name pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 rounded-sm border-keyline border-border bg-background px-2 py-1 text-label whitespace-nowrap text-foreground">
                      {label === landing.title ? label : `${label}, ${landing.title}`}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
          <div data-route-boat aria-hidden="true" className="pointer-events-none absolute top-0 left-0">
            <svg viewBox="0 0 34 16" width="28" height="13" className="-translate-x-1/2 -translate-y-[85%]">
              <path d="M1 3C6 8 12 9 17 9S28 8 33 3C31 11 25 15 17 15S3 11 1 3Z" fill="#6f5237" stroke="#14221f" strokeWidth="1.5" />
              <path d="M12 9L13 4H21L22 9Z" fill="#b4492b" stroke="#14221f" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </nav>
      <div className="flex items-center border-l border-rule px-1">
        <button
          type="button"
          data-tour-toggle
          data-state="play"
          aria-label={site.ride.tour.play}
          data-play={site.ride.tour.play}
          data-pause={site.ride.tour.pause}
          data-again={site.ride.tour.again}
          className="tour-toggle relative flex size-11 items-center justify-center rounded-sm text-accent hover:bg-muted"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="tour-play size-5" fill="currentColor">
            <path d="M7 4.5v15l12.5-7.5z" />
          </svg>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="tour-pause size-5" fill="currentColor">
            <rect x="6" y="4.5" width="4" height="15" rx="1" />
            <rect x="14" y="4.5" width="4" height="15" rx="1" />
          </svg>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="tour-again size-5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" />
          </svg>
          <BarTip>{site.ride.tour.play}</BarTip>
        </button>
        <AmbientToggle
          pauseLabel={site.ride.pause}
          playLabel={site.ride.play}
          className="ambient-toggle group relative flex size-11 items-center justify-center rounded-sm text-foreground hover:bg-muted"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M3 9c3-2.5 6-2.5 9 0s6 2.5 9 0M3 15c3-2.5 6-2.5 9 0s6 2.5 9 0" />
            <path d="M4 20L20 4" className="hidden group-data-paused:block" />
          </svg>
        </AmbientToggle>
      </div>
      <p data-tour-status role="status" className="sr-only" />
      <div
        data-tour-progress
        aria-hidden="true"
        className="absolute inset-x-1 bottom-0 h-0.5 origin-left bg-accent opacity-0"
      />
    </div>
  );
}

/**
 * The stacked page's map, for phones, small windows, and reduced motion: a slim
 * bar under the header that names the stop on screen, shows how far along the
 * route it is, and opens a list of every stop. The list is plain links inside a
 * details element, so it works without script.
 */
export function StopsBar() {
  return (
    <div data-stops-bar className="sticky top-19 z-40 border-b border-rule bg-background ride:hidden">
      <div className="mx-auto flex min-h-11 w-full max-w-4xl items-center justify-between gap-4 px-4 md:px-6">
        <Here className="invisible flex min-w-0 items-baseline gap-2 hydrated:visible" />
        <nav aria-label={site.ride.routeLabel}>
          <details data-stops className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 font-medium whitespace-nowrap text-link underline [&::-webkit-details-marker]:hidden">
              {site.ride.stops}
              <svg aria-hidden="true" viewBox="0 0 24 24" className="stops-chevron size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <ol className="absolute inset-x-0 top-full max-h-[calc(100svh-7.5rem)] overflow-y-auto border-b-[1.5px] border-border bg-background px-4 py-2 md:px-6">
              {landings.map((landing, index) => {
                const label = stopLabel(landing);
                return (
                  <li key={landing.id} className="mx-auto max-w-4xl">
                    <a
                      href={`#${landing.id}`}
                      className="flex min-h-11 items-baseline gap-4 py-2 text-foreground no-underline"
                    >
                      <span className="w-4 text-label text-muted-foreground">{index + 1}</span>
                      <span className="font-medium underline">{label}</span>
                      {label !== landing.title && (
                        <span className="text-label text-muted-foreground">{landing.title}</span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ol>
          </details>
        </nav>
      </div>
      <div
        data-here-progress
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-link"
      />
    </div>
  );
}
