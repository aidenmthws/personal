const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-4 py-2 font-medium no-underline";

/** Classes for links and buttons that read as buttons. */
export const buttonStyles = {
  accent: `${base} bg-accent text-accent-foreground hover:bg-accent-strong`,
  outline: `${base} border-keyline border-border bg-background text-foreground hover:bg-muted`,
  /** A quiet text link that still gives a 44 px target. */
  link: "inline-flex min-h-11 items-center gap-2 font-medium text-link underline hover:text-foreground",
};
