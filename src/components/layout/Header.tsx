import Link from "next/link";
import MobileDrawer from "./MobileDrawer";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-outline bg-surface">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <Link
          href="/"
          aria-label="Atikur Rahman — Home"
          className="flex items-center gap-gutter-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded bg-primary font-label text-label-md font-medium text-on-primary"
          >
            AR
          </span>
        </Link>

        <MobileDrawer />
      </div>
    </header>
  );
}
