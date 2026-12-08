export interface JournalArticle {
  id: string;
  category: string;
  categoryFilter: "moisture" | "scalp" | "regimen";
  readTime: string;
  title: string;
  summary: string;
  image: string;
  sections: {
    heading: string;
    body: string;
  }[];
  takeaways: string[];
  recommendedProductIds: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "layered-hydration",
    category: "SOFT & MOIST HAIR",
    categoryFilter: "moisture",
    readTime: "5 min read",
    title: "Why Water Alone Is Not Enough to Keep Hair Soft",
    summary:
      "Learn how to layer water, leave in conditioner, and hair butter so your curls stay soft for days.",
    image: "/images/journal/journal-1.png",
    sections: [
      {
        heading: "Why Water Dries Out So Fast",
        body: "Water is the best thing for dry hair, but on its own it dries into the air in just a few minutes. That is why spraying water without sealing it in can leave your hair feeling dry again very quickly.",
      },
      {
        heading: "The Simple 3 Step Moisture Method",
        body: "Start with damp hair. Smooth in a creamy Leave In Conditioner so the water stays inside your strands. Then rub a small amount of Hair Butter over your hair to seal the softness in.",
      },
      {
        heading: "How Long Softness Lasts",
        body: "When you seal water with natural plant butter instead of heavy grease, your hair stays soft, light, and easy to touch for 4 to 7 days without buildup.",
      },
    ],
    takeaways: [
      "Always moisturize damp hair, never bone dry hair.",
      "Use Leave In Conditioner before applying oils or butters.",
      "Focus Hair Butter on your dry ends.",
    ],
    recommendedProductIds: ["leave-in-conditioner", "whipped-butter"],
  },
  {
    id: "follicle-care",
    category: "HEALTHY SCALP",
    categoryFilter: "scalp",
    readTime: "4 min read",
    title: "Healthy Scalp, Healthy Hair: 4 Simple Habits",
    summary:
      "How gentle washing, light scalp massages, and pure herbal oils help your hair grow strong from the roots.",
    image: "/images/journal/journal-2.png",
    sections: [
      {
        heading: "1. Wash Gently Without Drying Out",
        body: "Sweat, dust, and heavy creams can block your scalp. A gentle wash like our Botanical Shampoo clears away dirt with tea tree and rosemary while leaving your scalp calm and fresh.",
      },
      {
        heading: "2. Use Light Oil Instead of Heavy Grease",
        body: "Heavy grease sits on your scalp and traps dirt and flakes. Instead, apply a few drops of light Botanical Hair Serum made with rosemary, lavender, hibiscus, and aloe vera.",
      },
      {
        heading: "3. Massage Your Scalp for 3 Minutes",
        body: "Use the soft pads of your fingers, never your nails, to massage your scalp in slow circles three nights a week. This feels relaxing and helps keep your roots healthy.",
      },
    ],
    takeaways: [
      "Wash your scalp every 1 to 2 weeks to keep it clean.",
      "Use 2 to 3 drops of Botanical Hair Serum instead of heavy grease.",
      "Keep braids and twists loose around your edges.",
    ],
    recommendedProductIds: ["clarifying-shampoo", "herbal-serum"],
  },
  {
    id: "natural-hair-mistakes",
    category: "WASH DAY GUIDE",
    categoryFilter: "regimen",
    readTime: "6 min read",
    title: "3 Common Natural Hair Mistakes and Easy Fixes",
    summary:
      "From combing dry hair to skipping conditioner, simple changes that quickly stop breakage and shedding.",
    image: "/images/journal/journal-3.png",
    sections: [
      {
        heading: "Mistake 1: Combing Completely Dry Hair",
        body: "Pulling a comb through dry curls causes strands to snap easily. Always wet your hair and coat it with a creamy conditioner first, then comb gently from the tips up to the roots.",
      },
      {
        heading: "Mistake 2: Skipping Rinse Out Conditioner",
        body: "Shampoo cleans your scalp, and Rinse Out Conditioner puts softness back into your hair so it feels smooth and stretchy before you even leave the shower.",
      },
      {
        heading: "Mistake 3: Sleeping Directly on Cotton",
        body: "Cotton pillowcases soak moisture right out of your hair overnight and cause friction. Wearing a satin bonnet or sleeping on a silk pillowcase keeps your hair soft while you sleep.",
      },
    ],
    takeaways: [
      "Always comb hair in small sections while coated in conditioner.",
      "Use Rinse Out Conditioner every time you shampoo.",
      "Protect your hair at night with satin or silk.",
    ],
    recommendedProductIds: ["moisture-conditioner", "leave-in-conditioner"],
  },
  {
    id: "porosity-guide",
    category: "KNOW YOUR HAIR",
    categoryFilter: "moisture",
    readTime: "5 min read",
    title: "How Your Hair Takes In Water: The Easy Home Test",
    summary:
      "Stop guessing what your hair likes. Learn how fast your hair drinks in water so you can pick the right cream or butter.",
    image: "/images/products/rinse-out.png",
    sections: [
      {
        heading: "Why Water Absorption Matters",
        body: "Every head of hair takes in water at a different speed. Knowing how your hair reacts to water saves you from buying products that just sit on top of your hair.",
      },
      {
        heading: "If Water Sits on Top of Your Hair",
        body: "Use warm water on wash day, lighter creams like our Leave In Conditioner, and just a small touch of Hair Butter to lock softness in without feeling heavy.",
      },
      {
        heading: "If Your Hair Drinks Water Fast and Dries Fast",
        body: "Use Rinse Out Conditioner well on wash day, layer Leave In Conditioner on damp hair, and seal generously with Whipped Natural Hair Butter.",
      },
    ],
    takeaways: [
      "Warm water helps stubborn hair drink in moisture better.",
      "Dry hair loves rich conditioner and a good layer of Hair Butter.",
      "Every hair type needs water first before oil or butter.",
    ],
    recommendedProductIds: ["moisture-conditioner", "whipped-butter"],
  },
  {
    id: "protective-styling",
    category: "WASH DAY GUIDE",
    categoryFilter: "regimen",
    readTime: "4 min read",
    title: "How to Keep Braids and Twists Healthy",
    summary:
      "Braids and twists help your hair grow long, as long as your scalp stays clean and moisturized. Here is how to keep them itch free.",
    image: "/images/products/hair-serum.png",
    sections: [
      {
        heading: "Wash and Moisturize Before Braiding",
        body: "Never braid dirty or dry hair. Wash well with Gentle Botanical Shampoo, soften with Rinse Out Conditioner, and seal with Leave In and Hair Butter before you start braiding.",
      },
      {
        heading: "Keep Your Scalp Calm While Styled",
        body: "Every 3 to 4 days, apply a few drops of Botanical Hair Serum along your parts to calm itchiness and keep your edges soft.",
      },
    ],
    takeaways: [
      "Always wash and moisturize hair before getting braids or twists.",
      "Do not let braids pull tightly on your edges.",
      "Use a few drops of light Hair Serum along your parts.",
    ],
    recommendedProductIds: ["clarifying-shampoo", "herbal-serum"],
  },
  {
    id: "wash-day-calm",
    category: "EASY ROUTINES",
    categoryFilter: "scalp",
    readTime: "5 min read",
    title: "The 45 Minute Wash Day: Easy and Stress Free",
    summary:
      "Wash day does not have to take all afternoon. Learn how washing in sections makes caring for your hair quick and calm.",
    image: "/images/philosophy-apothecary.png",
    sections: [
      {
        heading: "Wash in Sections to Save Time",
        body: "Splitting your hair into 4 to 6 loose twists before washing stops tangles and cuts your combing time in half.",
      },
      {
        heading: "Keep Your Steps Simple",
        body: "Wash your scalp section by section, smooth on Rinse Out Conditioner, rinse clean, and seal in softness with Leave In Conditioner and Hair Butter right after.",
      },
    ],
    takeaways: [
      "Wash your hair in 4 to 6 sections to prevent knots.",
      "Only comb when your hair is coated in slippery conditioner.",
      "Seal in moisture while your hair is still damp.",
    ],
    recommendedProductIds: ["clarifying-shampoo", "moisture-conditioner", "whipped-butter"],
  },
];
