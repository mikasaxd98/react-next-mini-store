export function Footer() {
  return (
    <footer className="mt-24 bg-green text-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-green font-display text-sm">
            S
          </span>
          <span className="font-display text-lg">SWIRLZY</span>
        </div>
        <p className="text-sm text-cream/70">
          Freshly crafted treats, made just for you — since 1985.
        </p>
      </div>
    </footer>
  );
}