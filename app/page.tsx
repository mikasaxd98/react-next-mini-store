import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";

export default function Home() {
  const topPicks = products.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
        <Reveal className="relative col-span-1 overflow-hidden rounded-[2rem] bg-mustard p-6 sm:rounded-[2.5rem] sm:p-10 md:col-span-2">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20" />
          <div className="absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-white/10" />
          <p className="relative font-display text-xs uppercase tracking-widest text-ink/70 sm:text-sm">
            Freshly crafted treats
          </p>
          <h1 className="relative mt-2 font-display text-4xl leading-none text-white drop-shadow-sm sm:text-6xl md:text-7xl">
            SWEEEEET
            <br />
            TREAT!
          </h1>
          <p className="relative mt-4 max-w-sm text-sm text-ink/80 sm:mt-6 sm:text-base">
            Made just for you — small batches, real butter, no shortcuts.
          </p>
          <div className="relative mt-6 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-6">
            <Link
              href="/store"
              className="rounded-full bg-ink px-5 py-2.5 font-display text-sm text-cream transition-transform hover:scale-105 sm:px-6 sm:py-3 sm:text-base"
            >
              Order now
            </Link>
            <div className="flex items-center gap-2 text-white">
              <span className="font-display text-xl sm:text-2xl">4.8</span>
              <span className="text-xs text-ink/70 sm:text-sm">since 1985</span>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:flex md:flex-col">
          <Reveal
            delay={0.1}
            className="flex-1 rounded-2xl bg-blue p-4 sm:rounded-[2rem] sm:p-6"
          >
            <h2 className="font-display text-lg text-ink sm:text-2xl">School</h2>
            <p className="mt-1 text-xs text-ink/70 sm:text-sm">
              Learn to bake deliciously
            </p>
            <Link
              href="/recipes"
              className="mt-4 inline-block rounded-full bg-ink px-4 py-1.5 font-display text-xs text-cream transition-transform hover:scale-105 sm:mt-6 sm:px-5 sm:py-2 sm:text-sm"
            >
              Explore
            </Link>
          </Reveal>

          <Reveal
            delay={0.2}
            className="flex-1 rounded-2xl bg-orange p-4 sm:rounded-[2rem] sm:p-6"
          >
            <h2 className="font-display text-lg text-white sm:text-2xl">Everyday</h2>
            <p className="mt-1 text-xs text-white/80 sm:text-sm">
              Freshly baked, delivered daily
            </p>
            <Link
              href="/store"
              className="mt-4 inline-block rounded-full bg-ink px-4 py-1.5 font-display text-xs text-cream transition-transform hover:scale-105 sm:mt-6 sm:px-5 sm:py-2 sm:text-sm"
            >
              Browse store
            </Link>
          </Reveal>
        </div>
      </div>

      <section className="mt-14 sm:mt-20">
        <Reveal>
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl text-ink sm:text-4xl">Top-5 Picks</h2>
            <Link href="/store" className="text-sm font-medium text-ink/60 hover:text-ink sm:text-base">
              View all →
            </Link>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-3 sm:gap-6">
          {topPicks.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.1}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
