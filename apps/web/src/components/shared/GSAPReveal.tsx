"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface GSAPRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  from?: "bottom" | "left" | "right" | "none";
}

export function GSAPReveal({
  children,
  delay = 0,
  className,
  from = "bottom",
}: GSAPRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;

      const fromVars: gsap.TweenVars = {
        opacity: 0,
        duration: 0.8,
        delay,
        ease: "power3.out",
      };

      if (from === "bottom") fromVars.y = 32;
      else if (from === "left") fromVars.x = -32;
      else if (from === "right") fromVars.x = 32;

      gsap.from(ref.current, {
        ...fromVars,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 88%",
          once: true,
        },
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
