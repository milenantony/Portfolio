export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-[var(--color-bg)]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative size-12">
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-accent)]" />
        </div>
        <p className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-muted)]">
          loading...
        </p>
      </div>
    </div>
  );
}
