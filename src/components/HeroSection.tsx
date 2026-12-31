import { ArrowDown, ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { ShimmerLink } from "@/components/motion/ShimmerLink";
import HeroAtmosphere from "@/components/motion/HeroAtmosphere";
import { RotatingAccent } from "@/components/motion/RotatingAccent";
import { Magnetic } from "@/components/motion/Magnetic";

const proof = [
  "Custom homes",
  "Builder-focused",
  "Premium finishes",
  "Utah craftsmanship",
];

export default function HeroSection() {
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, 140]);
  const imageScale = useTransform(scrollY, [0, 700], [1.08, 1.18]);

  return (
    <section id="home" className="relative min-h-[94vh] overflow-hidden bg-slate-950 lg:min-h-screen">
      <motion.img
        src="/tauro/hero-custom-home.webp"
        alt="High-end custom home interior finished by Tauro Painting in Utah"
        className="absolute inset-0 h-[120%] w-full object-cover object-center"
        fetchPriority="high"
        style={reducedMotion ? undefined : { y: imageY, scale: imageScale }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,12,17,0.82)_0%,rgba(8,12,17,0.52)_42%,rgba(8,12,17,0.16)_74%,rgba(8,12,17,0.08)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,17,0.28)_0%,transparent_34%,rgba(8,12,17,0.62)_100%)]" />
      <HeroAtmosphere />

      <div className="relative z-10 mx-auto flex min-h-[94vh] max-w-7xl items-end px-6 pb-14 pt-36 lg:min-h-screen lg:px-8 lg:pb-20">
        <div className="w-full">
          <div className="max-w-4xl rounded-[1.5rem] border border-white/20 bg-slate-950/35 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.28)] backdrop-blur-md sm:p-8">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.34em] text-white/70 sm:text-sm">
              High-end painting & custom finishes · Utah
            </p>

            <SplitHeadline
              as="h1"
              className="max-w-4xl text-[3.35rem] font-semibold leading-[0.95] tracking-[-0.045em] text-white sm:text-7xl lg:text-[6.4rem]"
              lines={[
                { text: "Finishes worthy" },
                { text: "of the home.", className: "gradient-text block" },
              ]}
            />

            <RotatingAccent />

            <p className="mt-7 max-w-2xl text-base leading-7 text-white/[0.78] sm:text-lg sm:leading-8">
              Precision painting, cabinetry, woodwork, and exterior finishes for custom homes,
              luxury remodels, and premium residential construction across Utah.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Magnetic>
                <ShimmerLink
                  to="/contact"
                  background="#ffffff"
                  shimmerColor="#c5a374"
                  className="text-slate-950 hover:text-slate-950"
                >
                  Request a walkthrough
                  <ArrowRight className="h-4 w-4" />
                </ShimmerLink>
              </Magnetic>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center border border-white/35 bg-white/5 px-7 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm transition hover:bg-white hover:text-slate-950"
              >
                Explore our work
              </Link>
            </div>

            <a
              href="tel:8019289520"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white/85 underline decoration-white/40 underline-offset-4 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              Call Tauro · (801) 928-9520
            </a>
          </div>

          <div className="mt-12 grid max-w-4xl grid-cols-2 border-t border-white/20 pt-6 sm:grid-cols-4">
            {proof.map((item) => (
              <div key={item} className="border-white/15 py-2 pr-4 sm:border-r sm:last:border-r-0 sm:pl-5 sm:first:pl-0">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/[0.62]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#services"
        aria-label="Scroll to services"
        className="absolute bottom-8 right-8 z-20 hidden h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-slate-950 lg:flex"
      >
        <ArrowDown className="h-4 w-4" />
      </a>
    </section>
  );
}
