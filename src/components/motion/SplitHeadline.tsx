import { useEffect, useState, type ElementType, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type HeadlineLine = {
  text: string;
  className?: string;
};

type SplitHeadlineProps = {
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  lines: HeadlineLine[];
  children?: ReactNode;
};

/**
 * React Bits Blur Text / Split Text treatment for marketing headlines.
 * Server HTML keeps the original heading copy visible for SEO and no-JS.
 */
export function SplitHeadline({
  as = "h1",
  id,
  className,
  lines,
}: SplitHeadlineProps) {
  const Tag = as as ElementType;
  const reducedMotion = useReducedMotion();
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (!reducedMotion) setAnimate(true);
  }, [reducedMotion]);

  if (!animate) {
    return (
      <Tag id={id} className={className}>
        {lines.map((line, index) => (
          <span key={line.text} className={line.className ?? (index > 0 ? "block" : undefined)}>
            {line.text}
          </span>
        ))}
      </Tag>
    );
  }

  const words = lines.flatMap((line, lineIndex) =>
    line.text.split(" ").map((word, wordInLine) => ({
      word,
      lineIndex,
      wordInLine,
      className: line.className ?? (lineIndex > 0 ? "block" : undefined),
    })),
  );

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{lines.map((line) => line.text).join(" ")}</span>
      {lines.map((line, lineIndex) => (
        <span
          key={line.text}
          aria-hidden="true"
          className={line.className ?? (lineIndex > 0 ? "block" : undefined)}
        >
          {words
            .filter((item) => item.lineIndex === lineIndex)
            .map((item, index) => {
              const delayIndex = words.findIndex(
                (candidate) =>
                  candidate.lineIndex === item.lineIndex && candidate.wordInLine === item.wordInLine,
              );
              return (
                <motion.span
                  key={`${line.text}-${item.word}-${index}`}
                  className="inline-block pr-[0.28em]"
                  initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.62,
                    delay: 0.08 + delayIndex * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {item.word}
                </motion.span>
              );
            })}
        </span>
      ))}
    </Tag>
  );
}
