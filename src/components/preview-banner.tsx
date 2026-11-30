export function PreviewBanner({ name }: { name: string }) {
  return (
    <div className="bg-band px-4 py-2 text-center text-xs tracking-wide text-band-ink">
      Prepared for {name}. Preview only, not the live site.
    </div>
  );
}
