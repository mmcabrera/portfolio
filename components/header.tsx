"use client";

import Link from "next/link";
import { useRef } from "react";
import { ThemeToggle } from "./theme-toggle";

const links = [
  ["Work", "#work"],
  ["Evaluation", "#evaluation"],
  ["Ask", "#ask"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export function Header() {
  const menu = useRef<HTMLElement>(null);

  return (
    <header className="top">
      <div className="wrap top-in">
        <a href="#top" className="mark">Michael Cabrera</a>
        <nav className="links" aria-label="Main">
          {links.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
          <Link href="/resume">Résumé</Link>
        </nav>
        <div className="top-end">
          <ThemeToggle />
          <button type="button" className="menu-btn" popoverTarget="menu">Menu</button>
        </div>
      </div>
      <nav id="menu" ref={menu} popover="auto" className="menu" aria-label="Menu" onClick={() => menu.current?.hidePopover()}>
        {links.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
        <Link href="/resume">Résumé</Link>
        <button type="button" className="menu-close">Close</button>
      </nav>
    </header>
  );
}
