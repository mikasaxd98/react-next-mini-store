"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useCartStore } from "@/store/cart-store";
import { useCartTotals } from "@/hooks/use-cart-totals";
import { useScrolled } from "@/hooks/use-scrolled";
import { useToggle } from "@/hooks/use-toggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/store", label: "Store" },
  { href: "/recipes", label: "Recipes" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const { totalCount } = useCartTotals();
  const openCart = useCartStore((state) => state.open);
  const scrolled = useScrolled();
  const [menuOpen, toggleMenu] = useToggle(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cream/90 backdrop-blur-md shadow-sm" : "bg-cream"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green text-cream font-display text-base sm:h-9 sm:w-9 sm:text-lg">
            S
          </span>
          <span className="font-display text-lg tracking-wide text-ink sm:text-xl">
            SWIRLZY
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative py-2 font-medium text-ink/80 transition-colors hover:text-ink"
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-orange"
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={openCart}
            className="relative flex items-center gap-2 rounded-full bg-green px-4 py-2 font-display text-xs text-cream shadow-sm transition-transform hover:scale-105 sm:px-5 sm:text-sm"
          >
            CART
            <motion.span
              key={totalCount}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex h-5 w-5 items-center justify-center rounded-full bg-mustard text-xs text-ink"
            >
              {totalCount}
            </motion.span>
          </button>

          <button
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full bg-ink/5 md:hidden"
          >
            <motion.span
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 5 : 0 }}
              className="h-0.5 w-4 rounded-full bg-ink"
            />
            <motion.span
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -5 : 0 }}
              className="h-0.5 w-4 rounded-full bg-ink"
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink/10 md:hidden"
          >
            <div className="flex flex-col px-4 py-3 sm:px-6">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={toggleMenu}
                    className={`rounded-xl px-3 py-3 font-display text-base ${
                      active ? "bg-mustard/30 text-ink" : "text-ink/70"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}