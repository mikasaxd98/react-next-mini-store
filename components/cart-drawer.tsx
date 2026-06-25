"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import { useCartTotals } from "@/hooks/use-cart-totals";
import { getProduct } from "@/lib/products";

export function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const close = useCartStore((state) => state.close);
  const lines = useCartStore((state) => state.lines);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const { totalPrice } = useCartTotals();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[60] bg-ink/40"
          />
          <motion.aside
            key="panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-sm flex-col bg-cream p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-ink">Your cart</h2>
              <button
                onClick={close}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-ink/5 text-xl text-ink"
              >
                ×
              </button>
            </div>

            {lines.length === 0 ? (
              <p className="mt-10 text-ink/60">
                Your cart is empty — add a treat to get started.
              </p>
            ) : (
              <div className="mt-6 flex flex-1 flex-col gap-4 overflow-y-auto">
                <AnimatePresence initial={false}>
                  {lines.map((line) => {
                    const product = getProduct(line.id);
                    if (!product) return null;
                    return (
                      <motion.div
                        key={line.id}
                        layout
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        transition={{ duration: 0.25 }}
                        className="flex items-center gap-3 rounded-2xl bg-white p-3"
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-mustard/25 text-2xl">
                          {product.emoji}
                        </div>
                        <div className="flex-1">
                          <p className="font-display text-sm text-ink">
                            {product.name}
                          </p>
                          <p className="text-xs text-ink/60">
                            ${product.price.toFixed(2)} each
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => removeItem(line.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/5 text-ink"
                            aria-label={`Remove one ${product.name}`}
                          >
                            −
                          </button>
                          <span className="w-4 text-center font-display text-sm">
                            {line.qty}
                          </span>
                          <button
                            onClick={() => addItem(line.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/5 text-ink"
                            aria-label={`Add one more ${product.name}`}
                          >
                            +
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}

            <div className="mt-6 border-t border-ink/10 pt-6">
              <div className="flex items-center justify-between font-display text-lg text-ink">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <Link
                href="/store"
                onClick={close}
                className="mt-4 block rounded-full bg-green px-5 py-3 text-center font-display text-cream transition-transform hover:scale-105"
              >
                Keep browsing
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}