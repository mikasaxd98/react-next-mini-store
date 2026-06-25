import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = { id: string; qty: number };

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  addItem: (id: string) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      addItem: (id) =>
        set((state) => {
          const existing = state.lines.find((line) => line.id === id);
          const lines = existing
            ? state.lines.map((line) =>
                line.id === id ? { ...line, qty: line.qty + 1 } : line
              )
            : [...state.lines, { id, qty: 1 }];
          return { lines, isOpen: true };
        }),
      removeItem: (id) =>
        set((state) => ({
          lines: state.lines
            .map((line) =>
              line.id === id ? { ...line, qty: line.qty - 1 } : line
            )
            .filter((line) => line.qty > 0),
        })),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    { name: "swirlzy-cart", partialize: (state) => ({ lines: state.lines }) }
  )
);