"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Network } from "lucide-react";

const links = [
  { href: "/pricing", label: "Game hosting" },
  { href: "/locations", label: "Locations" },
  { href: "/faq", label: "FAQ" },
  { href: "/status", label: "Launch status" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Infrastructure project home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Network size={20} aria-hidden="true" /></span>
          <span className="brand-word">INFRA<span>SYSTEMS</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <div className="header-side">
          <span className="prelaunch"><i aria-hidden="true" /> Pre-launch</span>
          <Link href="/status" className="button button-small">Project status</Link>
        </div>
        <button
          className="mobile-toggle"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav container" aria-label="Mobile navigation">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
        </nav>
      )}
    </header>
  );
}