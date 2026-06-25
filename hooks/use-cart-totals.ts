"use client";

import { useMemo } from "react";
import { useCartStore } from "@/store/cart-store";
import { getProduct } from "@/lib/products";

export function useCartTotals() {
  const lines = useCartStore((state) => state.lines);

  return useMemo(() => {
    return lines.reduce(
      (acc, line) => {
        const product = getProduct(line.id);
        acc.totalCount += line.qty;
        acc.totalPrice += (product?.price ?? 0) * line.qty;
        return acc;
      },
      { totalCount: 0, totalPrice: 0 }
    );
  }, [lines]);
}