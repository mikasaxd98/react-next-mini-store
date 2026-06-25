"use client";

import { AnimatePresence, motion } from "motion/react";
import { useToggle } from "@/hooks/use-toggle";
import { Reveal } from "@/components/reveal";

const recipes = [
  {
    title: "Classic Choco Sandwich Cookies",
    time: "35 min",
    tint: "bg-mustard/25",
    steps: [
      "Cream butter and sugar until pale and fluffy.",
      "Fold in flour and cocoa, chill the dough for 20 minutes.",
      "Bake rounds at 180°C for 10 minutes, cool completely.",
      "Sandwich two cookies with melted dark chocolate.",
    ],
  },
  {
    title: "Fluffy Honey Buns",
    time: "2 hr (incl. proofing)",
    tint: "bg-orange/25",
    steps: [
      "Proof yeast in warm milk with a spoon of honey.",
      "Knead into a soft dough, let rise for an hour.",
      "Shape into buns, brush with honey glaze before baking.",
      "Bake at 190°C until golden, glaze again while warm.",
    ],
  },
  {
    title: "Berry Tarts",
    time: "50 min",
    tint: "bg-blue/25",
    steps: [
      "Blind bake a buttery shortcrust shell.",
      "Whisk a quick vanilla pastry cream and chill.",
      "Fill the shell and top generously with fresh berries.",
      "Glaze berries with warm apricot jam for shine.",
    ],
  },
];

export default function RecipesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <Reveal>
        <h1 className="font-display text-4xl text-ink sm:text-5xl">Recipes</h1>
        <p className="mt-2 text-sm text-ink/60 sm:text-base">
          Learn to bake deliciously — straight from the Swirlzy kitchen.
        </p>
      </Reveal>

      <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:gap-4">
        {recipes.map((recipe, i) => (
          <Reveal key={recipe.title} delay={i * 0.1}>
            <RecipeAccordion recipe={recipe} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function RecipeAccordion({
  recipe,
}: {
  recipe: (typeof recipes)[number];
}) {
  const [open, toggleOpen] = useToggle(false);

  return (
    <div className={`overflow-hidden rounded-3xl ${recipe.tint}`}>
      <button
        onClick={toggleOpen}
        className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-6 sm:py-5"
      >
        <div>
          <h2 className="font-display text-lg text-ink sm:text-xl">{recipe.title}</h2>
          <p className="text-xs text-ink/60 sm:text-sm">{recipe.time}</p>
        </div>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-2xl text-ink"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ol className="flex flex-col gap-2 px-4 pb-4 text-sm text-ink/80 sm:px-6 sm:pb-6 sm:text-base">
              {recipe.steps.map((step, idx) => (
                <li key={step} className="flex gap-3">
                  <span className="font-display text-ink/50">{idx + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}