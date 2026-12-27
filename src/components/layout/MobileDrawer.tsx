"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { CONTACT_HREF, NAV_ITEMS, isNavItemActive } from "@/data/navigation";

export default function MobileDrawer() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusableRef = useRef<HTMLAnchorElement | null>(null);
  const restoreFocusRef = useRef(true);

  const closeDrawer = useCallback((restoreFocus = true) => {
    restoreFocusRef.current = restoreFocus;
    setIsOpen(false);
  }, []);

  // Track previous open state so focus returns only when closing from open.
  const wasOpenRef = useRef(false);
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      closeBtnRef.current?.focus();
    } else if (wasOpenRef.current && restoreFocusRef.current) {
      triggerBtnRef.current?.focus();
    }
    wasOpenRef.current = isOpen;
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Auto-close drawer when viewport widens past desktop breakpoint (1024px).
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeDrawer(false);
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [closeDrawer]);

  // Keyboard handling: Escape closes, Tab cycles focus inside the drawer.
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeDrawer(true);
        return;
      }
      if (e.key !== "Tab") return;
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (active === closeBtnRef.current) {
          e.preventDefault();
          lastFocusableRef.current?.focus();
        }
      } else if (active === lastFocusableRef.current) {
        e.preventDefault();
        closeBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeDrawer]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) closeDrawer(true);
  };

  const isContactActive = isNavItemActive(pathname, CONTACT_HREF);

  return (
    <>
      {/* Desktop navigation */}
      <nav
        className="hidden items-center gap-gutter-lg lg:flex"
        aria-label="Primary navigation"
      >
        {NAV_ITEMS.map((item) => {
          const active = isNavItemActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-sm border-b-2 pb-1 font-body text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                active
                  ? "border-primary text-primary"
                  : "border-transparent text-on-surface-variant hover:text-primary"
              }`}
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
        <Link
          href={CONTACT_HREF}
          aria-current={isContactActive ? "page" : undefined}
          className={`rounded border px-gutter-md py-gutter-xs font-body text-label-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
            isContactActive
              ? "border-primary bg-primary text-on-primary"
              : "border-outline text-on-surface hover:bg-surface-container-high hover:text-primary"
          }`}
        >
          Contact Me
        </Link>
      </nav>

      {/* Mobile menu toggle */}
      <button
        ref={triggerBtnRef}
        type="button"
        className="flex min-h-[40px] items-center gap-gutter-xs rounded-sm px-2 text-on-surface transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface lg:hidden"
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-drawer"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <Menu className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
        <span className="font-body text-label-sm">Menu</span>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-surface/80"
          onClick={handleBackdropClick}
          aria-hidden="true"
        />
      )}

      {/* Drawer dialog */}
      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed top-0 left-0 z-50 h-full w-full max-w-xs border-r border-outline bg-surface-container transform transition-all ${
          isOpen
            ? "visible translate-x-0 duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)]"
            : "invisible pointer-events-none -translate-x-full duration-[150ms] ease-[cubic-bezier(0.3,0,1,1)]"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-outline px-gutter-md">
          <span className="font-title text-title-md text-on-surface">
            Navigation
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded text-on-surface transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container"
            aria-label="Close navigation menu"
            onClick={() => closeDrawer(true)}
          >
            <X className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>
        <nav className="px-gutter-md py-gutter-md" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => closeDrawer(false)}
                className={`flex min-h-[44px] w-full items-center gap-gutter-sm rounded-lg px-gutter-sm py-gutter-sm text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container ${
                  active
                    ? "border-l-2 border-l-primary bg-surface-container-high text-primary"
                    : "text-on-surface-variant hover:bg-surface-container-high/50 hover:text-primary"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={CONTACT_HREF}
            ref={lastFocusableRef}
            onClick={() => closeDrawer(false)}
            aria-current={isContactActive ? "page" : undefined}
            className={`mt-gutter-md flex min-h-[44px] w-full items-center justify-center gap-gutter-sm rounded-lg border px-gutter-md py-gutter-sm text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container ${
              isContactActive
                ? "border-primary bg-primary text-on-primary"
                : "border-primary text-primary hover:bg-primary hover:text-on-primary"
            }`}
          >
            Contact Me
          </Link>
        </nav>
      </div>
    </>
  );
}
