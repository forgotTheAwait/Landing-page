"use client";

import { useEffect, useState } from "react";
import Tear from "./Tear";

/* Plays the tear whenever a link to a section (href="#...") is clicked */
export default function PageTear() {
  const [run, setRun] = useState(0);

  useEffect(() => {
    let timer: number | undefined;

    function onClick(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element).closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href")!;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      event.preventDefault();
      setRun((n) => n + 1);
      window.clearTimeout(timer);
      // jump while the paper is covering the screen
      timer = window.setTimeout(() => {
        target.scrollIntoView({ behavior: "instant" });
        history.pushState(null, "", hash);
      }, 260);
    }

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      window.clearTimeout(timer);
    };
  }, []);

  if (run === 0) return null;

  return (
    <div key={run} className="page-tear" aria-hidden="true" onAnimationEnd={(e) => {
      if (e.animationName === "tear-right") setRun(0);
    }}>
      <Tear />
    </div>
  );
}
