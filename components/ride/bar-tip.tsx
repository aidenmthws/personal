/** A small label that names an icon-only control on hover and focus. */
export function BarTip({ children }: { children: string }) {
  return (
    <span
      aria-hidden="true"
      className="bar-tip pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 rounded-sm border-keyline border-border bg-background px-2 py-1 text-label whitespace-nowrap text-foreground"
    >
      {children}
    </span>
  );
}
