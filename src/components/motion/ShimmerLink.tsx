import { type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type ShimmerLinkProps = {
  to?: string;
  href?: string;
  children: ReactNode;
  className?: string;
  shimmerColor?: string;
  background?: string;
};

/**
 * Magic UI Shimmer Button, adapted for React Router links and this site's
 * square editorial buttons. Tailwind 3-safe class names.
 */
export function ShimmerLink({
  to,
  href,
  children,
  className,
  shimmerColor = "#c5a374",
  background = "#ffffff",
}: ShimmerLinkProps) {
  const classes = cn(
    "group relative z-0 inline-flex min-h-12 items-center justify-center overflow-hidden whitespace-nowrap px-7 py-4 text-sm font-semibold uppercase tracking-[0.12em]",
    "transform-gpu transition-transform duration-300 ease-out active:translate-y-px",
    className,
  );
  const style = {
    "--spread": "90deg",
    "--shimmer-color": shimmerColor,
    "--speed": "3.2s",
    "--cut": "1px",
    "--bg": background,
  } as CSSProperties;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-30 overflow-visible blur-[2px] motion-reduce:hidden"
        style={{ containerType: "size" }}
      >
        <span className="animate-shimmer-slide absolute inset-0 aspect-square h-[100cqh]">
          <span className="animate-spin-around absolute -inset-full w-auto [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
        </span>
      </span>
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
      <span
        aria-hidden="true"
        className="absolute inset-[var(--cut)] -z-20 [background:var(--bg)]"
      />
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} style={style}>
        {inner}
      </a>
    );
  }

  return (
    <Link to={to ?? "/contact"} className={classes} style={style}>
      {inner}
    </Link>
  );
}
