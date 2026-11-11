import { site } from "@/content/landings";

/**
 * My name, which turns to Malayalam on hover, and on focus when it sits in a
 * link. The Malayalam is laid over the English, so the swap never moves the layout. The
 * Malayalam is hidden from assistive tech, so the name read out stays English.
 */
export function NameSwap() {
  return (
    <span className="group relative block">
      <span className="name-swap-out block">{site.name}</span>
      <span lang="ml" aria-hidden="true" className="name-swap-in absolute top-0 left-0 whitespace-nowrap">
        {site.nameMalayalam}
      </span>
    </span>
  );
}
