"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { LINKS } from "@/lib/data/links";

const navItems = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "techstack", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    // A section is active while it crosses a thin band near the top third,
    // which works for sections taller than the screen too.
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -69% 0px" }
    );
    document
      .querySelectorAll("main > section[id]")
      .forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <nav aria-label="Main" className="wrap">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#hero" className="text-lg font-bold tracking-tight">
            Mozammil Raja
          </a>

          <div className="flex items-center gap-2">
            <div className="hidden items-center md:flex">
              {navItems.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${
                    active === id ? "text-primary" : "text-muted-foreground"
                  }`}>
                  {label}
                </a>
              ))}
            </div>
            <a
              href={LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline ml-2 hidden !px-4 !py-2 text-sm sm:inline-flex">
              Resume
            </a>
            <ThemeToggle />
            <button
              className="flex h-11 w-11 items-center justify-center md:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
              aria-label={isOpen ? "Close menu" : "Open menu"}>
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div id="mobile-nav" className="border-t border-border py-2 md:hidden">
            {navItems.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className="block py-3 font-medium"
                onClick={() => setIsOpen(false)}>
                {label}
              </a>
            ))}
            <a
              href={LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="block py-3 font-medium sm:hidden">
              Resume
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
