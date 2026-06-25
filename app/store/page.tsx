"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { products, type Product } from "@/lib/products";

const categories: { id: Product["category"] | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cookies", label: "Cookies" },
  { id: "buns", label: "Buns" },
  { id: "tarts", label: "Tarts" },
  { id: "cakes", label: "Cakes" },
];

export default function StorePage() {
  const [category, setCategory] = useState<typeof categories[number]["id"]>(
    "all"
  );

  const filtered =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Reveal>
        <h1 className="font-display text-4xl text-ink sm:text-5xl">Store</h1>
        <p className="mt-2 max-w-md text-sm text-ink/60 sm:text-base">
          Everything we bake, in one place. Pick your favorite and add it to
          the cart.
        </p>
      </Reveal>

      <div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
        {categories.map((c) => {
          const active = c.id === category;
          return (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className="relative rounded-full px-4 py-1.5 font-display text-xs text-ink transition-colors hover:bg-white/60 sm:px-5 sm:py-2 sm:text-sm"
            >
              {active && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 rounded-full bg-mustard"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <span className="relative">{c.label}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
      >
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </motion.div>
    </div>
  );
}
