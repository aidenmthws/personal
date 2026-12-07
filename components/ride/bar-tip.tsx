/** A small label that names an icon-only control on hover and focus. */
export function BarTip({ children }: { children: string }) {
  return (
    <span
      aria-hidden="true"
      className="bar-tip pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-sm bg-secondary px-2 py-1 text-label whitespace-nowrap text-secondary-foreground"
    >
      {children}
    </span>
  );
}
