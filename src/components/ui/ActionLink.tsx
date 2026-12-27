import type { ReactNode } from "react";

type Variant = "primary" | "secondary";

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

const variantClasses: Record<Variant, string> = {
  primary: "bg-accent text-background hover:bg-lime-300",
  secondary: "border border-line text-foreground hover:border-accent hover:text-accent",
};

interface ActionLinkProps {
  variant: Variant;
  href: string;
  children: ReactNode;
  /** Set when the link should trigger a file download. */
  download?: string;
  external?: boolean;
  className?: string;
  "aria-label"?: string;
}

/** Anchor-based button used for CTAs such as Download CV and Get in touch. */
export function ActionLink({
  variant,
  href,
  children,
  download,
  external = false,
  className = "",
  ...aria
}: ActionLinkProps) {
  return (
    <a
      href={href}
      download={download}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...aria}
    >
      {children}
    </a>
  );
}
