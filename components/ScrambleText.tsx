"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const glyphs = "!<>-_\\/[]{}=+*^?#$%&01";

type ScrambleTextProps = {
  text: string;
  className?: string;
  as?: "h2" | "h3" | "span" | "p";
};

export function ScrambleText({ text, className, as: Tag = "span" }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const hasPlayed = useRef(false);
  const elementRef = useRef<HTMLElement>(null);

  const scramble = useCallback(() => {
    const duration = 800;
    const start = performance.now();
    const chars = text.split("");

    function tick() {
      const elapsed = performance.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const revealed = Math.floor(progress * chars.length);

      const result = chars
        .map((char, i) => {
          if (char === " " || char === "\n") return char;
          if (i < revealed) return char;
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        })
        .join("");

      setDisplay(result);
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [text]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const el = elementRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayed.current) {
          hasPlayed.current = true;
          scramble();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [text, scramble]);

  return (
    <Tag ref={elementRef as React.Ref<HTMLHeadingElement>} className={className}>
      {display}
    </Tag>
  );
}
