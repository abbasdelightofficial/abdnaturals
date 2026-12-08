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
  howToUse: string;
  pricing: string;
  priceNumber: number;
  image: string;
}

export interface ProductCombo {
  id: string;
  badge: string;
  title: string;
  description: string;
  includes: string[];
  images: string[];
  pricing: string;
  priceNumber: number;
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "whipped-butter",
    routineStep: 4,
    size: "250G JAR",
    category: "LOCK IN MOISTURE",
    categoryFilter: "sealants",
    title: "Whipped Natural Hair Butter",
    shortDescription:
      "Rich, creamy hair butter that keeps thick hair soft and moisturized for days.",
    description:
      "A soft, creamy hair butter that melts smoothly into your hair. It locks in moisture for days so your curls stay soft, shiny, and less likely to break.",
    bestFor: "Thick curls, dry ends, twists, and braids",
    howToUse:
      "After applying water or Leave In Conditioner, rub a small amount between your palms and smooth from the middle of your hair down to the ends.",
    pricing: "₦2,500",
    priceNumber: 2500,
    image: "/images/products/hair-butter.png",
  },
  {
    id: "clarifying-shampoo",
    routineStep: 1,
    size: "250ML PUMP",
    category: "CLEANSE & REFRESH",
    categoryFilter: "cleansers",
    title: "Gentle Botanical Shampoo",
    shortDescription:
      "Gentle scalp wash that removes dirt and buildup without drying out your hair.",
    description:
      "Washes your scalp clean to remove sweat and old product buildup while keeping your hair feeling soft and strong.",
    bestFor: "Itchy scalp, product buildup, and dull curls",
    howToUse:
      "Wet your hair well with warm water, massage gently into your scalp in small sections, and rinse clean.",
    pricing: "₦2,000",
    priceNumber: 2000,
    image: "/images/products/shampoo.png",
  },
  {
    id: "leave-in-conditioner",
    routineStep: 3,
    size: "250ML PUMP",
    category: "SOFTEN & DETANGLE",
    categoryFilter: "conditioners",
    title: "Leave In Conditioner",
    shortDescription:
      "Light daily hair cream that softens curls fast and makes combing easy.",
    description:
      "A light, creamy conditioner that softens knots right away. It makes combing through your hair smooth, gentle, and painless.",
    bestFor: "Daily softness, easy combing, and fresh curls",
    howToUse:
      "Smooth generously through damp hair from roots to ends. Comb gently with your fingers or a wide comb before applying Hair Butter.",
    pricing: "₦2,000",
    priceNumber: 2000,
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
      "Creamy wash day conditioner that makes hair feel silky, stretchy, and easy to comb.",
    description:
      "A rich rinse out conditioner that wraps every strand in softness. It helps smooth rough hair and leaves your curls feeling soft after every wash.",
    bestFor: "Softening hair after shampoo and easy wash day combing",
    howToUse:
      "Apply evenly after shampooing, gently comb through in the shower, leave on for 5 to 10 minutes, then rinse clean.",
    pricing: "₦2,000",
    priceNumber: 2000,
    image: "/images/products/rinse-out.png",
  },
  {
    id: "herbal-serum",
    routineStep: 5,
    size: "100ML BOTTLE",
    category: "SOOTHE & SHINE",
    categoryFilter: "serums",
    title: "Botanical Hair Serum",
    shortDescription:
      "Light hair oil that calms a dry scalp and adds a healthy natural shine.",
    description:
      "A light, nourishing oil made to care for your roots, calm dry itchy spots, and give your hair and edges a healthy shine without feeling greasy.",
    bestFor: "Thinning edges, dry scalp, and braids or twists",
    howToUse:
      "Part your hair and apply 2 to 3 drops onto your scalp and edges three times a week. Massage gently with your fingertips for a few minutes.",
    pricing: "₦2,500",
    priceNumber: 2500,
    image: "/images/products/hair-serum.png",
  },
  {
    id: "anti-dandruff-shampoo",
    routineStep: 6,
    size: "250ML PUMP",
    category: "SCALP RELIEF",
    categoryFilter: "cleansers",
    title: "Anti Dandruff Shampoo",
    shortDescription:
      "Cleanses, calms, and protects your scalp to clear flakes without stripping your hair.",
    description:
      "Made for flaky or itchy scalps. It gently washes away dandruff while keeping your scalp calm, clean, and comfortable.",
    bestFor: "Flaky scalp, dandruff relief, and itchy roots",
    howToUse:
      "Apply straight to your wet scalp, massage gently for 2 to 3 minutes, then rinse well with warm water.",
    pricing: "₦3,000",
    priceNumber: 3000,
    image: "/images/products/anti-dandruff.png",
  },
  {
    id: "styling-gel",
    routineStep: 7,
    size: "250ML JAR",
    category: "DEFINE & HOLD",
    categoryFilter: "styling",
    title: "Styling Gel",
    shortDescription:
      "Defines curls and holds styles neatly without crunch, dryness, or white flakes.",
    description:
      "A gentle styling gel that shapes curls, smooths flyaways, and holds your style in place without drying out your hair or leaving white flakes.",
    bestFor: "Defined curls, neat edges, twists, and sleek styles",
    howToUse:
      "Smooth through damp hair with your fingers or a brush to define your curls or lay your edges neatly. Let air dry.",
    pricing: "₦3,000",
    priceNumber: 3000,
    image: "/images/products/styling-gel.png",
  },
  {
    id: "hair-food",
    routineStep: 8,
    size: "250G JAR",
    category: "FEED & STRENGTHEN",
    categoryFilter: "sealants",
    title: "Hair Food",
    shortDescription:
      "Feeds, strengthens, and protects your hair every day for visibly stronger, healthier strands.",
    description:
      "A rich daily hair food made to care for dry, weak hair, soften rough texture, and help stop everyday breakage.",
    bestFor: "Dry hair, weak ends, and everyday hair and scalp care",
    howToUse:
      "Rub a small amount onto your hair and scalp whenever your hair feels dry to keep it soft, shiny, and protected.",
    pricing: "₦1,000",
    priceNumber: 1000,
    image: "/images/products/hair-food.png",
  },
  {
    id: "hair-mist",
    routineStep: 9,
    size: "250ML SPRAY",
    category: "REFRESH & HYDRATE",
    categoryFilter: "serums",
    title: "Hair Mist",
    shortDescription:
      "Light daily spray that refreshes dry curls and adds instant moisture anytime.",
    description:
      "A refreshing spray that wakes up dry hair in seconds. Use it before combing, styling, or applying butter so your curls stay soft and hydrated all day.",
    bestFor: "Dry curls, morning refresh, braids, and protective styles",
    howToUse:
      "Spray lightly over dry or braided hair whenever it needs moisture, then follow with Leave In Conditioner or Hair Serum.",
    pricing: "₦1,000",
    priceNumber: 1000,
    image: "/images/products/hair-mist.png",
  },
];

export const COMBOS: ProductCombo[] = [
  {
    id: "combo-moisturizing",
    badge: "Daily Moisture Set",
    title: "Moisturizing Combo",
    description:
      "Everything you need to keep dry curls soft, hydrated, and shiny all week.",
    includes: ["Hair Mist", "Leave In Conditioner", "Botanical Hair Serum"],
    images: [
      "/images/products/hair-mist.png",
      "/images/products/leave-in.png",
      "/images/products/hair-serum.png",
    ],
    pricing: "₦5,500",
    priceNumber: 5500,
  },
  {
    id: "combo-wash-day",
    badge: "Complete Wash Set",
    title: "Wash Day Combo",
    description:
      "Cleanse, soften, and detangle your hair easily from start to finish on wash day.",
    includes: [
      "Gentle Botanical Shampoo",
      "Rinse Out Conditioner",
      "Leave In Conditioner",
    ],
    images: [
      "/images/products/shampoo.png",
      "/images/products/rinse-out.png",
      "/images/products/leave-in.png",
    ],
    pricing: "₦6,000",
    priceNumber: 6000,
  },
  {
    id: "combo-anti-dandruff",
    badge: "Scalp Relief Set",
    title: "Anti Dandruff Combo",
    description:
      "Clears flakes and calms an itchy scalp while keeping your curls soft and moisturized.",
    includes: ["Anti Dandruff Shampoo", "Whipped Natural Hair Butter"],
    images: [
      "/images/products/anti-dandruff.png",
      "/images/products/hair-butter.png",
    ],
    pricing: "₦5,500",
    priceNumber: 5500,
  },
];

export const ROUTINE_STEPS = PRODUCTS.filter(
  (product) => product.routineStep <= 5
).sort((a, b) => a.routineStep - b.routineStep);
