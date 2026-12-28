"use client";

import { useEffect, useRef } from "react";
import { startHome } from "@/components/home/controller";
import styles from "@/components/home/home.module.css";

export function HomeMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => startHome(ref.current!), []);
  return (
    <div ref={ref} className={styles.home}>
      {children}
    </div>
  );
}
