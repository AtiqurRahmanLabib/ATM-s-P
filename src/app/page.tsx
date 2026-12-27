export default function HomePage() {
  return (
    <section className="mx-auto flex min-h-screen max-w-7xl flex-col items-start justify-center px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
      <p className="font-label text-label-sm uppercase text-primary">
        Project Initialized
      </p>
      <h1 className="mt-gutter-sm font-display text-display-lg-mobile sm:text-display-lg text-on-surface">
        Mahi&apos;s Portfolio
      </h1>
      <p className="mt-gutter-md max-w-prose text-body-lg text-on-surface-variant">
        Next.js App Router, TypeScript, Tailwind CSS design tokens, fonts, and
        ESLint are configured. Portfolio pages and components have not been
        implemented yet pending client sign-off on open items in{" "}
        <code className="font-label text-label-md text-on-surface">
          docs/requirements/SRS.md
        </code>
        .
      </p>
    </section>
  );
}
