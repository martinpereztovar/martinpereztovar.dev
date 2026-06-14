"use client";

import { useEffect, useRef } from "react";

export default function Spotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    if (!spotlight) return;

    const handleMouseMove = (event: MouseEvent) => {
      const x = ((event.clientX / window.innerWidth) * 100).toFixed(2);
      const y = ((event.clientY / window.innerHeight) * 100).toFixed(2);

      spotlight.style.setProperty("--mx", `${x}%`);
      spotlight.style.setProperty("--my", `${y}%`);
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return <div ref={spotlightRef} id="spotlight" aria-hidden="true" />;
}
