"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import type { NavItem } from "@/content";
import { Logo } from "./logo";

export function Header({ nav }: { nav: NavItem[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  return (
    <header className="top" onKeyDown={(e) => { if (e.key === "Escape" && open) { close(); button.current?.focus(); } }}>
      <Link className="logo" href="/" onClick={close}><Logo /></Link>
      <button ref={button} id="menu" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>Menu</button>
      <nav className={open ? "main open" : "main"} id="nav" aria-label="Main">
        {nav.map(({ href, label, minor }) => <Link key={href} className={minor ? "minor" : undefined} href={href} onClick={close} aria-current={path === href ? "page" : undefined}>{label}</Link>)}
        <Link className="btn" href="/contact" onClick={close} aria-current={path === "/contact" ? "page" : undefined}>Get a quote</Link>
      </nav>
    </header>
  );
}
