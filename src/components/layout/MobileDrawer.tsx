"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
] as const;

const CONTACT_HREF = "/contact";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export default function MobileDrawer({
  isOpen,
  onClose,
  pathname,
}: MobileDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const firstFocusableRef = useRef<HTMLAnchorElement | null>(null);
  const lastFocusableRef = useRef<HTMLAnchorElement | null>(null);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      closeBtnRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Keyboard handling: Escape closes, Tab cycles focus inside the drawer.
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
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
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60"
          onClick={handleBackdropClick}
          aria-hidden="true"
        />
      )}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!isOpen}
        className={`fixed top-0 left-0 z-50 h-full w-full max-w-xs bg-surface-container border-r border-outline transform transition-all ${
          isOpen
            ? "visible translate-x-0 duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)]"
            : "invisible pointer-events-none -translate-x-full duration-[150ms] ease-[cubic-bezier(0.3,0,1,1)]"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-gutter-md border-b border-outline">
          <span className="font-body text-label-lg font-bold">Navigation</span>
          <button
            ref={closeBtnRef}
            className="flex w-8 h-8 items-center justify-center rounded text-on-surface hover:text-primary transition-colors"
            aria-label="Close navigation menu"
            onClick={onClose}
          >
            <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>
        <nav className="px-gutter-md py-gutter-md" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item, index) => {
            const active = pathname === item.href;
            const isFirst = index === 0;
            return (
              <Link
                key={item.href}
                href={item.href}
                ref={isFirst ? firstFocusableRef : undefined}
                onClick={onClose}
                className={`flex w-full items-center gap-gutter-sm px-gutter-sm py-gutter-md rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-surface-container-high text-primary border-l-2 border-l-primary"
                    : "text-on-surface-variant hover:text-primary hover:bg-surface-container-high/50"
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
            onClick={onClose}
            className="mt-gutter-md flex w-full items-center justify-center gap-gutter-sm px-gutter-md py-gutter-md rounded-lg border border-primary text-primary text-sm font-medium transition-colors hover:bg-primary hover:text-on-primary"
          >
            Contact Me
          </Link>
        </nav>
      </div>
    </>
  );
}
