"use client";

import { useEffect, useRef } from "react";

const START = 46;

/** The plan and the finished house, with a handle to slide between them. The drawing arrives as fixed markup from the server. */
export function HeroScene({ plan, built }: { plan: string; built: string }) {
  const box = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const touched = useRef(false);
  const show = (v: number) => box.current?.style.setProperty("--p", `${v}%`);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const begin = performance.now() + 300;
    const step = (now: number) => {
      if (touched.current || !range.current) return;
      const k = Math.min(1, Math.max(0, (now - begin) / 1500));
      const v = 88 - (88 - START) * (1 - (1 - k) ** 3);
      show(v);
      range.current.value = String(v);
      if (k < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="scene" ref={box}>
      <div dangerouslySetInnerHTML={{ __html: plan + built }} />
      <input ref={range} type="range" min={0} max={100} defaultValue={START} aria-label="Slide between the plan and the finished house"
        onInput={(e) => { touched.current = true; show(Number(e.currentTarget.value)); }} />
      <div className="bar"><i><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 6L2 12L8 18M16 6L22 12L16 18" /></svg></i></div>
      <b className="a">The plan</b>
      <b className="z">The building</b>
    </div>
  );
}
