import { z } from "zod";

/**
 * ChemReactionBalancerTemplate — data schema
 *
 * Any reaction can be rendered purely from these props (no code changes):
 *  - `reactants` / `products` describe each molecule and the atoms in ONE unit of it
 *  - `steps` describe the balancing sequence; each step lists the coefficient of
 *    every molecule id (missing ids default to 1) and may spotlight one molecule.
 */

/** Atoms in one unit of a molecule, e.g. Fe_2O_3 -> { Fe: 2, O: 3 } */
export const atomCountsSchema = z.record(z.string(), z.number().int().nonnegative());

export const moleculeSchema = z.object({
  id: z.string().min(1),
  /** Use "_" for subscripts: "Fe_2O_3", "Ca(OH)_2", "SO_4^{2-}" */
  formula: z.string().min(1),
  atoms: atomCountsSchema,
});

export const elementSchema = z.object({
  symbol: z.string().min(1),
  name: z.string(),
  /** Any CSS hex color, e.g. "#F97316" */
  color: z.string(),
});

export const reactionStepSchema = z.object({
  durationInFrames: z.number().int().positive(),
  /** Bengali (or any language) explanation shown in the bottom banner */
  caption: z.string(),
  /** molecule id -> coefficient for this step (missing ids default to 1) */
  coefficients: z.record(z.string(), z.number().int().positive()),
  /** Optional molecule id to spotlight / pulse during this step */
  highlightId: z.string().optional(),
});

export const chemReactionBalancerSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  reactants: z.array(moleculeSchema).min(1),
  products: z.array(moleculeSchema).min(1),
  elements: z.array(elementSchema).min(1),
  steps: z.array(reactionStepSchema).min(1),
});

export type Molecule = z.infer<typeof moleculeSchema>;
export type ChemElement = z.infer<typeof elementSchema>;
export type ReactionStep = z.infer<typeof reactionStepSchema>;
export type ChemReactionBalancerProps = z.infer<typeof chemReactionBalancerSchema>;

/**
 * Rusting of iron:  Fe + O₂ → Fe₂O₃   ==>   4Fe + 3O₂ → 2Fe₂O₃
 *
 * Step 0  intro (all 1)      Fe 1 | 2   O 2 | 3   -> unbalanced
 * Step 1  Fe₂O₃ × 2          Fe 1 | 4   O 2 | 6
 * Step 2  O₂ × 3             Fe 1 | 4   O 6 | 6   -> oxygen balanced
 * Step 3  Fe × 4             Fe 4 | 4   O 6 | 6   -> fully balanced
 * Step 4  finale / hold
 */
export const defaultProps: ChemReactionBalancerProps = {
  title: "রাসায়নিক বিক্রিয়া সমতাকরণ",
  subtitle: "লোহার মরিচা ধরা — সংযোজন বিক্রিয়া",
  reactants: [
    { id: "fe", formula: "Fe", atoms: { Fe: 1 } },
    { id: "o2", formula: "O_2", atoms: { O: 2 } },
  ],
  products: [{ id: "fe2o3", formula: "Fe_2O_3", atoms: { Fe: 2, O: 3 } }],
  elements: [
    { symbol: "Fe", name: "আয়রন", color: "#F97316" },
    { symbol: "O", name: "অক্সিজেন", color: "#38BDF8" },
  ],
  steps: [
    {
      durationInFrames: 150,
      caption:
        "শুরুতে সমীকরণটি দেখো — বাম ও ডান পাশে Fe ও O পরমাণুর সংখ্যা সমান নয়। তাই সমীকরণটি অসমতাকৃত।",
      coefficients: { fe: 1, o2: 1, fe2o3: 1 },
    },
    {
      durationInFrames: 150,
      caption: "প্রথমে O মেলাই। Fe₂O₃-এর আগে ২ বসালে ডান পাশে O পরমাণু হয় ৬টি।",
      coefficients: { fe: 1, o2: 1, fe2o3: 2 },
      highlightId: "fe2o3",
    },
    {
      durationInFrames: 150,
      caption:
        "এবার বাম পাশে O₂-এর আগে ৩ বসাই। এখন দুই পাশেই O পরমাণু ৬টি করে — অক্সিজেন সমতাকৃত!",
      coefficients: { fe: 1, o2: 3, fe2o3: 2 },
      highlightId: "o2",
    },
    {
      durationInFrames: 150,
      caption: "ডান পাশে Fe পরমাণু ৪টি। তাই বাম পাশে Fe-এর আগে ৪ বসাই। এখন লোহাও সমতাকৃত!",
      coefficients: { fe: 4, o2: 3, fe2o3: 2 },
      highlightId: "fe",
    },
    {
      durationInFrames: 180,
      caption:
        "অভিনন্দন! ৪Fe + ৩O₂ → ২Fe₂O₃ — দুই পাশেই Fe ৪টি ও O ৬টি। সমীকরণ এখন সম্পূর্ণ সমতাকৃত।",
      coefficients: { fe: 4, o2: 3, fe2o3: 2 },
    },
  ],
};

export const chemReactionBalancerDefaultProps = defaultProps;
