interface ChipProps {
  label: string;
}

/** Compact technology chip — no progress bars or ratings (spec 3.4). */
export function Chip({ label }: ChipProps) {
  return (
    <span className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-muted transition-colors duration-200 hover:border-accent hover:text-foreground">
      {label}
    </span>
  );
}
