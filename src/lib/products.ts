export type ProductCategoryFilter =
  | "sealants"
  | "cleansers"
  | "conditioners"
  | "serums";

export interface ProductItem {
  id: string;
  routineStep: number;
  size: string;
  category: string;
  categoryFilter: ProductCategoryFilter;
  title: string;
  shortDescription: string;
  description: string;
  bestFor: string;
  keyIngredients: string[];
  howToUse: string;
  pricing: string;
  image: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "whipped-butter",
    routineStep: 4,
    size: "150ML JAR",
    category: "SEAL & PROTECT",
    categoryFilter: "sealants",
    title: "Whipped Botanical Hair Butter",
    shortDescription:
      "Deep moisture sealant with raw shea & chebe extract. Locks hydration into dense hair strands for days.",
    description:
      "A rich, cloud-like butter that melts effortlessly into your strands. Locks in moisture for days so your curls stay soft, juicy, and protected from snapping.",
    bestFor: "Thick coils, dry ends, twist-outs, and braid-outs",
    keyIngredients: ["Raw Shea Butter", "Pure Chébé Extract", "Cold-Pressed Baobab Oil"],
    howToUse:
      "After applying water or Hydrating Leave-In Conditioner, warm a small amount between your palms and smooth from mid-lengths to ends to lock hydration in.",
    pricing: "Price on Request",
    image: "/images/products/hair-butter.png",
  },
  {
    id: "clarifying-shampoo",
    routineStep: 1,
    size: "250ML PUMP",
    category: "CLEANSE & CLARIFY",
    categoryFilter: "cleansers",
    title: "Gentle Clarifying Shampoo",
    shortDescription:
      "Sulfate-free scalp cleanser with tea tree & rosemary. Lifts buildup without stripping essential moisture.",
    description:
      "Cleanses your scalp deeply to remove sweat and heavy product buildup without stripping away the natural oils your hair needs to stay elastic.",
    bestFor: "Itchy scalps, product buildup, refreshing dull curls",
    keyIngredients: ["Tea Tree Oil", "Rosemary Hydrosol", "Organic Aloe Leaf Juice"],
    howToUse:
      "Soak hair thoroughly with warm water, massage into the scalp with your fingertips in sections, and let the gentle lather rinse down your strands.",
    pricing: "Price on Request",
    image: "/images/products/shampoo.png",
  },
  {
    id: "leave-in-conditioner",
    routineStep: 3,
    size: "250ML PUMP",
    category: "HYDRATE & DETANGLE",
    categoryFilter: "conditioners",
    title: "Hydrating Leave-In Conditioner",
    shortDescription:
      "Daily detangling & moisture milk with aloe vera. Softens curls immediately for effortless styling and comb-through.",
    description:
      "A lightweight botanical moisture milk that gives your hair instant slip. Makes combing through knots smooth, gentle, and completely painless.",
    bestFor: "Daily moisture boost, gentle finger-detangling, wash-and-gos",
    keyIngredients: ["Aloe Vera Juice", "Slippery Elm Bark", "Sweet Almond Oil"],
    howToUse:
      "Work generously through damp, freshly washed sections from roots to ends. Finger-detangle or glide a wide-tooth comb before sealing with Hair Butter.",
    pricing: "Price on Request",
    image: "/images/products/leave-in.png",
  },
  {
    id: "moisture-conditioner",
    routineStep: 2,
    size: "250ML PUMP",
    category: "NOURISH & SMOOTH",
    categoryFilter: "conditioners",
    title: "Moisture-Rich Conditioner",
    shortDescription:
      "Slip & cuticle-smoothing botanical treatment. Restores elasticity and leaves hair velvety soft after every wash.",
    description:
      "A velvety rinse-out treatment that coats each strand in rich hydration. Smooths down rough cuticles to leave your curls silky, soft, and easy to manage.",
    bestFor: "Post-shampoo replenishment, improving curl elasticity and slip",
    keyIngredients: ["Hibiscus Flower Extract", "Virgin Argan Oil", "Marshmallow Root"],
    howToUse:
      "Apply evenly after shampooing, gently detangle in the shower, leave on for 5–10 minutes (or 20 minutes under a warm cap), then rinse with cool water.",
    pricing: "Price on Request",
    image: "/images/products/rinse-out.png",
  },
  {
    id: "herbal-serum",
    routineStep: 5,
    size: "30ML DROPPER",
    category: "STIMULATE & SOOTHE",
    categoryFilter: "serums",
    title: "Nourishing Herbal Scalp Serum",
    shortDescription:
      "Concentrated follicle stimulation & shine elixir. Formulated with rosemary, black castor, and baobab.",
    description:
      "A potent herbal drop formulated to wake up sleepy follicles, soothe dry itchy patches, and lock in glossy, lightweight shine along your edges.",
    bestFor: "Thinning edges, flaky scalps, soothing protective styles",
    keyIngredients: ["Rosemary Essential Oil", "Jamaican Black Castor", "Moringa Oil"],
    howToUse:
      "Part hair in rows and apply 2–3 drops directly to your scalp and hairline 3 times weekly. Massage gently with fingertips for 3–5 minutes.",
    pricing: "Price on Request",
    image: "/images/products/hair-serum.png",
  },
];

export const ROUTINE_STEPS = [...PRODUCTS].sort(
  (a, b) => a.routineStep - b.routineStep
);

