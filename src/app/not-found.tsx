import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-[family-name:var(--font-mono)] text-sm text-[var(--color-accent)]">
          {"// 404: route_not_found"}
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
          This page didn&apos;t compile.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[var(--color-muted)]">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[#0a0a0a] transition-transform hover:scale-[1.03]"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
