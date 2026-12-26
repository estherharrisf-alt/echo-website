"use client";

import { useState, type ReactNode } from "react";

export function ServiceList({ items }: { items: { title: string; text: string; marker: ReactNode; photo: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="svc">
      {items.map((s, i) => (
        <div key={s.title} className={i === active ? "on" : undefined}>
          <button type="button" aria-expanded={i === active} onClick={() => setActive(i)}><span className="mk">{s.marker}</span>{s.title}</button>
          <div className="body"><p>{s.text}</p></div>
          {s.photo}
        </div>
      ))}
    </div>
  );
}
