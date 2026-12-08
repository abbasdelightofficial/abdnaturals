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
    category: "MOISTURE & RETENTION",
    categoryFilter: "moisture",
    readTime: "5 min read",
    title: "The Art of Layered Hydration: Why Water Alone Isn't Enough",
    summary:
      "Understanding the difference between hydrating with water and sealing with botanical butters to keep coils supple for days.",
    image: "/images/journal/journal-1.png",
    sections: [
      {
        heading: "Why Water Evaporates So Fast",
        body: "Water is the only true moisturizer for textured hair—but on its own, water evaporates into the air within minutes, often leaving curls feeling even drier than before. That is why misting your hair without following up with a humectant and sealant feels like an endless cycle.",
      },
      {
        heading: "The 3-Layer Hydration System",
        body: "Start on damp, freshly misted hair. Layer in a water-based leave-in milk rich in aloe vera and botanical slip so moisture binds inside the hair shaft. Finally, smooth a pea-to-coin-sized amount of Whipped Botanical Hair Butter over your sections to seal the cuticle shut and slow down evaporation.",
      },
      {
        heading: "How Long Should Softness Last?",
        body: "When you layer liquid hydration beneath a breathable plant butter rather than heavy petroleum grease, your hair stays soft, flexible, and touchable for 4 to 7 days without buildup.",
      },
    ],
    takeaways: [
      "Always hydrate on damp—never bone-dry—hair.",
      "Use a water-rich leave-in before applying oils or butters.",
      "Focus Whipped Botanical Hair Butter on your oldest, driest ends.",
    ],
    recommendedProductIds: ["leave-in-conditioner", "whipped-butter"],
  },
  {
    id: "follicle-care",
    category: "SCALP WELLNESS",
    categoryFilter: "scalp",
    readTime: "4 min read",
    title: "Healthy Scalp, Thriving Crown: 4 Mindful Practices for Follicle Care",
    summary:
      "How gentle clarifying, herbal massage, and lightweight oils cultivate an optimal foundation for healthy hair retention.",
    image: "/images/journal/journal-2.png",
    sections: [
      {
        heading: "1. Cleanse Without Stripping",
        body: "Sweat, dust, and heavy edge products quietly clog hair follicles. A sulfate-free botanical cleanser like our Gentle Clarifying Shampoo lifts away residue with tea tree and rosemary while leaving your scalp barrier calm and balanced.",
      },
      {
        heading: "2. Feed Your Follicles, Not Your Pillowcase",
        body: "Thick greases sit on top of the scalp and trap flakes. Instead, apply a few drops of lightweight herbal serum infused with rosemary, black castor, and baobab directly along your parts.",
      },
      {
        heading: "3. Make Scalp Massage a 3-Minute Ritual",
        body: "Use the warm pads of your fingertips—never your fingernails—to massage your scalp in slow circular motions three nights a week. This gently boosts circulation and softens tension around your hairline.",
      },
    ],
    takeaways: [
      "Wash your scalp every 7 to 14 days to prevent clogged follicles.",
      "Use 2–3 drops of Nourishing Herbal Scalp Serum rather than heavy grease.",
      "Keep protective styles loose around your hairline and edges.",
    ],
    recommendedProductIds: ["clarifying-shampoo", "herbal-serum"],
  },
  {
    id: "natural-hair-mistakes",
    category: "REGIMEN GUIDE",
    categoryFilter: "regimen",
    readTime: "6 min read",
    title: "3 Common Natural Hair Mistakes (And How to Gently Course-Correct)",
    summary:
      "From over-manipulation during styling to dry detangling—simple shifts that immediately reduce shedding and stress.",
    image: "/images/journal/journal-3.png",
    sections: [
      {
        heading: "Mistake 1: Detangling Bone-Dry Hair",
        body: "Pulling a comb or brush through dry coils snaps strands right at the curl bend. Always saturate hair with water and a high-slip conditioner first, then work gently from your ends upward toward the roots.",
      },
      {
        heading: "Mistake 2: Skipping Rinse-Out Conditioning",
        body: "Shampoo opens the cuticle to clean; a moisture-rich rinse-out conditioner smooths the cuticle back down and restores elasticity before you even step out of the shower.",
      },
      {
        heading: "Mistake 3: Sleeping Directly on Cotton",
        body: "Cotton pillowcases pull water straight out of your hair overnight and create friction breakage. Wrapping your crown in a satin bonnet or sleeping on a silk pillowcase preserves days of hydration.",
      },
    ],
    takeaways: [
      "Always detangle in small sections saturated with slip.",
      "Never skip rinse-out conditioning after clarifying.",
      "Protect your ends every night with satin or silk.",
    ],
    recommendedProductIds: ["moisture-conditioner", "leave-in-conditioner"],
  },
  {
    id: "porosity-guide",
    category: "HAIR SCIENCE",
    categoryFilter: "moisture",
    readTime: "5 min read",
    title: "Low Porosity vs. High Porosity: The Simple At-Home Test",
    summary:
      "Stop guessing what your hair wants. Understand how your hair cuticle behaves with water so you can choose the right leave-ins and sealants every single time.",
    image: "/images/products/rinse-out.png",
    sections: [
      {
        heading: "What Porosity Actually Means",
        body: "Porosity simply describes how easily water enters and leaves your hair strands. Knowing yours saves you money on products that just sit on top of your hair.",
      },
      {
        heading: "Low Porosity Coils",
        body: "If water beads up on your hair before soaking in, your cuticles are tightly packed. Use warm water on wash day, lighter water-based milks like our Hydrating Leave-In, and a small amount of Whipped Butter to seal without heaviness.",
      },
      {
        heading: "High Porosity Coils",
        body: "If your hair absorbs water instantly and dries out quickly, your cuticles have more gaps. Layer Moisture-Rich Conditioner deeply, follow with Leave-In, and seal generously with Whipped Botanical Hair Butter.",
      },
    ],
    takeaways: [
      "Low porosity thrives with warm water and lightweight layering.",
      "High porosity loves rich cuticle-smoothing conditioners and sealing butters.",
      "Both porosities need consistent water-based hydration first.",
    ],
    recommendedProductIds: ["moisture-conditioner", "whipped-butter"],
  },
  {
    id: "protective-styling",
    category: "REGIMEN GUIDE",
    categoryFilter: "regimen",
    readTime: "4 min read",
    title: "How to Keep Protective Styles Truly Protective",
    summary:
      "Braids, twists, and cornrows are amazing for length retention—unless they dry your scalp out. Here is how to keep your scalp hydrated and itch-free all month long.",
    image: "/images/products/hair-serum.png",
    sections: [
      {
        heading: "Prep Before You Braid",
        body: "Never install braids or twists on unwashed or dry hair. Start with a thorough wash using Gentle Clarifying Shampoo, deep condition with Moisture-Rich Conditioner, and lock moisture into your strands with Leave-In and Hair Butter before braiding.",
      },
      {
        heading: "Keep Your Scalp Calm While Styled",
        body: "Every 3 to 4 days, apply Nourishing Herbal Scalp Serum along your parts to calm itchiness and keep your hairline nourished without heavy waxy buildup.",
      },
    ],
    takeaways: [
      "Cleanse and deeply hydrate hair before installing any protective style.",
      "Avoid tight tension around your fragile edges.",
      "Use lightweight herbal serum along parts to soothe your scalp.",
    ],
    recommendedProductIds: ["clarifying-shampoo", "herbal-serum"],
  },
  {
    id: "wash-day-calm",
    category: "ROUTINE RITUALS",
    categoryFilter: "scalp",
    readTime: "5 min read",
    title: "The 45-Minute Wash Day: Take the Exhaustion Out of Sunday",
    summary:
      "Wash day doesn't need to take 6 hours. Learn how proper sectioning and high-slip conditioners turn washing into a calm, rewarding self-care ritual.",
    image: "/images/philosophy-apothecary.png",
    sections: [
      {
        heading: "Section First, Wash Faster",
        body: "Dividing your hair into 4 to 6 loose twists before stepping under the water prevents tangling and cuts detangling time in half.",
      },
      {
        heading: "Follow a Simple 4-Step Flow",
        body: "Cleanse your scalp section by section, smooth on Moisture-Rich Conditioner for instant slip, rinse cool, and lock in softness with Leave-In + Whipped Botanical Hair Butter right after.",
      },
    ],
    takeaways: [
      "Wash in 4–6 sections to avoid single-strand knots.",
      "Detangle only when coated in slippery conditioner.",
      "Seal moisture immediately while hair is still damp.",
    ],
    recommendedProductIds: ["clarifying-shampoo", "moisture-conditioner", "whipped-butter"],
  },
];

