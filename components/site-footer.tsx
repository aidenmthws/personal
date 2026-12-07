import { site } from "@/content/landings";

export function SiteFooter() {
  return (
    <footer className="relative z-40 w-full border-t border-rule bg-background py-12">
      <div className="mx-auto flex w-full max-w-4xl flex-wrap items-start justify-between gap-x-12 gap-y-6 px-4 md:px-6">
        <div>
          <h2 className="font-display text-heading font-medium">{site.log.title}</h2>
          <p className="mt-2 max-w-xl text-label text-muted-foreground">{site.log.body}</p>
        </div>
        <ul className="flex flex-col">
          <li>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center">
              {site.email}
            </a>
          </li>
          <li>
            <a href={site.linkedin.href} className="inline-flex min-h-11 items-center">
              {site.linkedin.label}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
