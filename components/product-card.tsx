
"use client";

import { motion } from "motion/react";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/lib/products";

const tintClasses: Record<Product["tint"], string> = {
  mustard: "bg-mustard/25",
  blue: "bg-blue/25",
  orange: "bg-orange/25",
  green: "bg-green/15",
};

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col rounded-3xl bg-white p-5 shadow-sm"
    >
      <div
        className={`flex h-32 items-center justify-center rounded-2xl text-5xl ${tintClasses[product.tint]}`}
      >
        {product.emoji}
      </div>
      <h3 className="mt-4 font-display text-lg text-ink">{product.name}</h3>
      <p className="mt-1 flex-1 text-sm text-ink/60">{product.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-display text-lg text-ink">
          ${product.price.toFixed(2)}
        </span>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => addItem(product.id)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-green text-cream text-xl leading-none"
          aria-label={`Add ${product.name} to cart`}
        >
          +
        </motion.button>
      </div>
    </motion.div>
  );
}
