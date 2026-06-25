export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "cookies" | "buns" | "tarts" | "cakes";
  emoji: string;
  tint: "mustard" | "blue" | "orange" | "green";
};

export const products: Product[] = [
  {
    id: "choco-sandwich",
    name: "Choco Sandwich Cookie",
    description: "Two buttery cookies hugging a layer of dark chocolate.",
    price: 12,
    category: "cookies",
    emoji: "🍪",
    tint: "mustard",
  },
  {
    id: "honey-bun",
    name: "Honey Bun",
    description: "Fluffy bun with sweet honey glaze.",
    price: 4.99,
    category: "buns",
    emoji: "🥐",
    tint: "orange",
  },
  {
    id: "melon-bun",
    name: "Melon Buns",
    description: "Light bun with smooth melon filling.",
    price: 5.5,
    category: "buns",
    emoji: "🍈",
    tint: "blue",
  },
  {
    id: "berry-tart",
    name: "Berry Tart",
    description: "Freshly baked, delivered daily right to your door.",
    price: 10,
    category: "tarts",
    emoji: "🫐",
    tint: "green",
  },
  {
    id: "lemon-tart",
    name: "Lemon Tart",
    description: "Zesty lemon curd in a crisp buttery shell.",
    price: 9,
    category: "tarts",
    emoji: "🍋",
    tint: "mustard",
  },
  {
    id: "choco-cake",
    name: "Midnight Choco Cake",
    description: "Rich layered chocolate cake, dusted with cocoa.",
    price: 14,
    category: "cakes",
    emoji: "🍰",
    tint: "orange",
  },
  {
    id: "strawberry-cake",
    name: "Strawberry Cloud Cake",
    description: "Soft sponge cake with whipped cream and strawberries.",
    price: 15,
    category: "cakes",
    emoji: "🍓",
    tint: "blue",
  },
  {
    id: "cinnamon-roll",
    name: "Cinnamon Roll",
    description: "Warm spiral roll with cinnamon swirl and glaze.",
    price: 6,
    category: "buns",
    emoji: "🌀",
    tint: "green",
  },
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}