export default function NativeAdCard() {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-dashed border-amber-300 bg-amber-50/50 p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="rounded-full bg-amber-200 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900">
          Sponsored
        </span>
        <span className="text-xs text-muted">Advertisement</span>
      </div>
      <h2 className="mb-1 text-base font-bold leading-snug text-foreground">
        Discover Top Stories Recommended For You
      </h2>
      <p className="text-sm leading-relaxed text-muted">
        Sponsored content tailored to your interests.
      </p>
      <div
        id="native-ad-slot"
        className="mt-3 min-h-[1px]"
        data-ad-slot="native-feed"
        suppressHydrationWarning
      />
    </article>
  );
}
