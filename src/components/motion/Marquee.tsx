import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  pauseOnHover?: boolean;
};

/**
 * Magic UI Marquee, used only for existing service-area names.
 */
export function Marquee({ children, className, pauseOnHover = true }: MarqueeProps) {
  return (
    <div className={cn("group flex overflow-hidden motion-reduce:overflow-x-auto", className)}>
      <div
        className={cn(
          "flex min-w-full shrink-0 items-center gap-10 py-1 motion-safe:animate-marquee",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className={cn(
          "flex min-w-full shrink-0 items-center gap-10 py-1 motion-safe:animate-marquee",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
      >
        {children}
      </div>
    </div>
  );
}
