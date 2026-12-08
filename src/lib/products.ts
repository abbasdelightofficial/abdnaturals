export type ProductCategoryFilter =
  | "sealants"
  | "cleansers"
  | "conditioners"
  | "serums"
  | "styling";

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
    size: "250G JAR",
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
    pricing: "₦2,500",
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
    pricing: "₦2,000",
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
    pricing: "₦2,000",
    image: "/images/products/leave-in.png",
  },
  {
    id: "moisture-conditioner",
    routineStep: 2,
    size: "250ML PUMP",
    category: "NOURISH & SMOOTH",
    categoryFilter: "conditioners",
    title: "Rinse Out Conditioner",
    shortDescription:
      "Slip & cuticle-smoothing botanical treatment. Restores elasticity and leaves hair velvety soft after every wash.",
    description:
      "A velvety rinse-out treatment that coats each strand in rich hydration. Smooths down rough cuticles to leave your curls silky, soft, and easy to manage.",
    bestFor: "Post-shampoo replenishment, improving curl elasticity and slip",
    keyIngredients: ["Hibiscus Flower Extract", "Virgin Argan Oil", "Marshmallow Root"],
    howToUse:
      "Apply evenly after shampooing, gently detangle in the shower, leave on for 5–10 minutes (or 20 minutes under a warm cap), then rinse thoroughly.",
    pricing: "₦2,000",
    image: "/images/products/rinse-out.png",
  },
  {
    id: "herbal-serum",
    routineStep: 5,
    size: "100ML BOTTLE",
    category: "STIMULATE & SOOTHE",
    categoryFilter: "serums",
    title: "Botanical Hair Serum",
    shortDescription:
      "Concentrated follicle stimulation & shine elixir. Formulated with lavender, rosemary, hibiscus, and aloe vera.",
    description:
      "A potent botanical oil blend formulated to wake up sleepy follicles, soothe dry itchy patches, and lock in glossy, lightweight shine along your hair and edges.",
    bestFor: "Thinning edges, flaky scalps, soothing protective styles",
    keyIngredients: ["Lavender", "Rosemary", "Hibiscus", "Aloe Vera"],
    howToUse:
      "Part hair in rows and apply 2–3 drops directly to your scalp and hairline 3 times weekly. Massage gently with fingertips for 3–5 minutes.",
    pricing: "₦2,500",
    image: "/images/products/hair-serum.png",
  },
  {
    id: "anti-dandruff-shampoo",
    routineStep: 6,
    size: "250ML PUMP",
    category: "SCALP CARE & RELIEF",
    categoryFilter: "cleansers",
    title: "Anti-Dandruff Shampoo",
    shortDescription:
      "Cleanses, soothes, and protects for a healthy scalp and flake-free hair without harsh stripping.",
    description:
      "Formulated specifically for flaky, itchy, or sensitive scalps. Gently clears dandruff buildup while soothing scalp discomfort so your roots stay fresh and balanced.",
    bestFor: "Flaky scalps, dandruff relief, itchy or irritated scalp",
    keyIngredients: ["Tea Tree Extract", "Neem Leaf", "Coconut Botanicals", "Peppermint"],
    howToUse:
      "Apply directly to wet scalp, massage gently for 2–3 minutes to allow the soothing botanicals to work, then rinse thoroughly with lukewarm water.",
    pricing: "₦3,000",
    image: "/images/products/anti-dandruff.png",
  },
  {
    id: "styling-gel",
    routineStep: 7,
    size: "250ML JAR",
    category: "DEFINE & HOLD",
    categoryFilter: "styling",
    title: "Botanical Styling Gel",
    shortDescription:
      "Define, hold, and nourish without crunch or flaking. Crafted for soft, defined, healthy curls.",
    description:
      "A conditioning plant-based styling gel that defines curls, smooths flyaways, and delivers lasting touchable hold without drying alcohol or white flaking.",
    bestFor: "Wash-and-gos, sleek edges, twist-outs, and curl definition",
    keyIngredients: ["Flaxseed Extract", "Aloe Vera Gel", "Botanical Humectants"],
    howToUse:
      "Smooth through damp, conditioned sections with your fingers or a styling brush to clump curls or lay edges cleanly. Air-dry or diffuse.",
    pricing: "Price on Request",
    image: "/images/products/styling-gel.png",
  },
  {
    id: "hair-food",
    routineStep: 8,
    size: "250G JAR",
    category: "NOURISH & STRENGTHEN",
    categoryFilter: "sealants",
    title: "Botanical Hair Food",
    shortDescription:
      "Nourish, strengthen, and protect your strands daily for visibly stronger, healthier natural hair.",
    description:
      "A nutrient-dense daily hair food infused with African botanicals to feed weak, brittle strands, soften coarse texture, and guard against everyday breakage.",
    bestFor: "Dry hair, brittle ends, daily scalp and strand nourishment",
    keyIngredients: ["Shea Butter", "African Herbal Oils", "Vitamin E"],
    howToUse:
      "Apply a small amount directly to hair and scalp as needed to soften dry texture, boost shine, and protect vulnerable ends.",
    pricing: "₦1,000",
    image: "/images/products/hair-food.png",
  },
];

export const ROUTINE_STEPS = PRODUCTS.filter(
  (product) => product.routineStep <= 5
).sort((a, b) => a.routineStep - b.routineStep);
