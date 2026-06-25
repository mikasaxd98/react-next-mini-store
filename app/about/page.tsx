import { Reveal } from "@/components/reveal";

const milestones = [
  {
    year: "1985",
    title: "A small kitchen in town",
    text: "Swirlzy starts as a tiny family bakery with one oven and a big love for cookies.",
  },
  {
    year: "1998",
    title: "Our first storefront",
    text: "Word spreads, and Swirlzy opens its doors on Main Street.",
  },
  {
    year: "2012",
    title: "Baking school launches",
    text: "We start teaching neighbors and curious bakers our family recipes.",
  },
  {
    year: "Today",
    title: "Treats delivered daily",
    text: "Still handmade, still fresh — now delivered straight to your door.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <Reveal>
        <h1 className="font-display text-4xl text-ink sm:text-5xl">About Swirlzy</h1>
        <p className="mt-4 text-sm text-ink/70 sm:text-base">
          Freshly crafted treats, made just for you. For four decades we have
          been baking small batches with real butter, real fruit, and no
          shortcuts — because the best treats are the honest ones.
        </p>
      </Reveal>

      <div className="mt-10 flex flex-col gap-6 border-l-2 border-mustard/40 pl-6 sm:mt-14 sm:gap-8 sm:pl-8">
        {milestones.map((m, i) => (
          <Reveal key={m.year} delay={i * 0.1} className="relative">
            <span className="absolute -left-[1.95rem] flex h-5 w-5 items-center justify-center rounded-full bg-green text-[9px] text-cream sm:-left-[2.55rem] sm:h-6 sm:w-6 sm:text-[10px]">
              {i + 1}
            </span>
            <p className="font-display text-xs uppercase tracking-widest text-orange sm:text-sm">
              {m.year}
            </p>
            <h2 className="mt-1 font-display text-xl text-ink sm:text-2xl">{m.title}</h2>
            <p className="mt-1 text-sm text-ink/60 sm:text-base">{m.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
