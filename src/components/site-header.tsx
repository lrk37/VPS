"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Network } from "lucide-react";

const links = [
  { href: "/pricing", label: "Game hosting" },
  { href: "/locations", label: "Locations" },
  { href: "/status", label: "Launch status" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Infrastructure project home">
          <span className="brand-mark"><Network size={20} /></span>
          <span className="brand-word">INFRA<span>STRUCTURE</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <div className="header-side">
          <span className="prelaunch"><i /> Pre-launch</span>
          <Link href="/status" className="button button-small">Project status</Link>
        </div>
        <button className="mobile-toggle" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {open && <nav className="mobile-nav container" aria-label="Mobile navigation">
        {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
      </nav>}
    </header>
  );
}