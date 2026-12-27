interface SectionHeadingProps {
  label: string;
  heading: string;
  intro?: string;
  align?: "left" | "center";
}

/** Section label + heading + optional intro, styled per the dark minimalist concept. */
export function SectionHeading({ label, heading, intro, align = "left" }: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      <span className="text-xs font-semibold tracking-eyebrow text-accent uppercase">{label}</span>
      <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {heading}
      </h2>
      {intro ? <p className="max-w-2xl text-base text-muted">{intro}</p> : null}
    </div>
  );
}
