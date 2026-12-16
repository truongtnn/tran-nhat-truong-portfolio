"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/site";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActive(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-80px 0px -55% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia("(min-width: 768px)").matches) setOpen(false);
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-white/95 backdrop-blur-md">
      <nav aria-label="Primary" className="page-wrap flex h-16 items-center justify-between gap-4">
        <a href="#hero" className="text-sm font-semibold tracking-tight text-[var(--text)]">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`rounded-md px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <a href="#contact" className="btn btn-primary hidden md:inline-flex">
          Contact
        </a>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[var(--text)] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="text-xl leading-none">
            {open ? "×" : "☰"}
          </span>
        </button>
      </nav>

      <div id="mobile-nav" hidden={!open} className="border-t border-[var(--border)] bg-white md:hidden">
          <ul className="page-wrap flex flex-col py-2">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block py-3 text-base font-medium ${
                      isActive ? "text-[var(--accent)]" : "text-[var(--text)]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="py-3">
              <a href="#contact" className="btn btn-primary w-full" onClick={() => setOpen(false)}>
                Contact
              </a>
            </li>
          </ul>
        </div>
    </header>
  );
}
