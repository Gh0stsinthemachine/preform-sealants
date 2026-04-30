"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Get a Quote" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header style={{ backgroundColor: "#1c2426", borderBottom: "1px solid #2a3336" }}>
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="flex flex-col leading-none">
          <span
            className="text-xl font-bold tracking-widest uppercase"
            style={{ color: "#E8DCC8" }}
          >
            Preform
          </span>
          <span
            className="text-xs font-semibold tracking-[0.25em] uppercase"
            style={{ color: "#C65455" }}
          >
            Sealants
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.slice(0, -1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium tracking-wide uppercase transition-colors"
              style={{
                color: pathname === l.href ? "#C65455" : "#c8bca6",
              }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="text-sm font-semibold tracking-wide uppercase px-5 py-2.5 transition-colors"
            style={{
              backgroundColor: "#C65455",
              color: "#E8DCC8",
            }}
          >
            Get a Quote
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 h-0.5 transition-all"
            style={{ backgroundColor: "#E8DCC8" }}
          />
          <span
            className="block w-6 h-0.5 transition-all"
            style={{ backgroundColor: "#E8DCC8" }}
          />
          <span
            className="block w-6 h-0.5 transition-all"
            style={{ backgroundColor: "#E8DCC8" }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          className="md:hidden px-6 pb-6 flex flex-col gap-4"
          style={{ borderTop: "1px solid #2a3336" }}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium tracking-wide uppercase pt-4"
              style={{
                color: pathname === l.href ? "#C65455" : "#c8bca6",
              }}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
