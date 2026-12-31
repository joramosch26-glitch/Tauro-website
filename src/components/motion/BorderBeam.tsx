import { cn } from "@/lib/utils";

type BorderBeamProps = {
  className?: string;
};

export function BorderBeam({ className }: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-10 overflow-hidden motion-reduce:hidden",
        className,
      )}
      style={{
        padding: 2,
        WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
      }}
    >
      <div className="absolute -inset-[45%] animate-border-beam bg-[conic-gradient(from_0deg,transparent_0_68%,#c5a374_76%,#f8efe0_82%,transparent_90%)]" />
    </div>
  );
}
