"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import MobileDrawer from "./MobileDrawer";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
] as const;

const CONTACT_HREF = "/contact";

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-outline bg-surface">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <Link
          href="/"
          className="flex items-center gap-gutter-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded bg-primary font-label text-label-md font-bold text-on-primary">
            AR
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-gutter-lg" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-sm border-b-2 border-transparent pb-1 font-body text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                  active
                    ? "text-primary border-primary"
                    : "text-on-surface-variant hover:text-primary"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={CONTACT_HREF}
            className="font-body text-label-sm text-on-surface border border-outline rounded px-gutter-md py-gutter-xs transition-colors hover:bg-surface-container-high hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Contact Me
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="lg:hidden flex min-h-[40px] items-center gap-gutter-xs rounded-sm px-2 text-on-surface hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          aria-label="Open navigation menu"
          aria-expanded={isOpen}
          aria-controls="mobile-drawer"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <Menu className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          <span className="font-body text-label-sm">Menu</span>
        </button>
      </div>

      <MobileDrawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        pathname={pathname}
      />
    </header>
  );
}
