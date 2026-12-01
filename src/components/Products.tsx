"use client";

import React from "react";
import Image from "next/image";
import { getWhatsAppLink } from "@/lib/constants";

interface Product {
  id: string;
  size: string;
  category: string;
  title: string;
  description: string;
  pricing: string;
  image: string;
}

const products: Product[] = [
  {
    id: "whipped-butter",
    size: "150ML JAR",
    category: "SEAL & PROTECT",
    title: "Whipped Botanical Hair Butter",
    description:
      "Deep moisture sealant with raw shea & chebe extract. Locks hydration into dense hair strands for days.",
    pricing: "[Price on Request]",
    image: "/images/products/hair-butter.png",
  },
  {
    id: "clarifying-shampoo",
    size: "250ML PUMP",
    category: "CLEANSE & CLARIFY",
    title: "Gentle Clarifying Shampoo",
    description:
      "Sulfate-free scalp cleanser with tea tree & rosemary. Lifts buildup without stripping essential moisture.",
    pricing: "[Price on Request]",
    image: "/images/products/shampoo.png",
  },
  {
    id: "leave-in-conditioner",
    size: "250ML PUMP",
    category: "HYDRATE & DETANGLE",
    title: "Hydrating Leave-In Conditioner",
    description:
      "Daily detangling & moisture milk with aloe vera. Softens curls immediately for effortless styling and comb-through.",
    pricing: "[Price on Request]",
    image: "/images/products/leave-in.png",
  },
  {
    id: "moisture-conditioner",
    size: "250ML PUMP",
    category: "NOURISH & SMOOTH",
    title: "Moisture-Rich Conditioner",
    description:
      "Slip & cuticle-smoothing botanical treatment. Restores elasticity and leaves hair velvety soft after every wash.",
    pricing: "[Price on Request]",
    image: "/images/products/rinse-out.png",
  },
  {
    id: "herbal-serum",
    size: "30ML DROPPER",
    category: "STIMULATE & SOOTHE",
    title: "Nourishing Herbal Serum",
    description:
      "Concentrated follicle stimulation & shine elixir. Formulated with rosemary, black castor, and baobab.",
    pricing: "[Price on Request]",
    image: "/images/products/hair-serum.png",
  },
];

export default function Products() {
  return (
    <section className="relative bg-[#FAF7F0] py-16 sm:py-24 border-t border-[#ede7d8]/60 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div 
        className="pointer-events-none absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#f5ede0]/40 rounded-full blur-3xl -z-10"
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Row: Title & Concierge Ordering Card */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-12">
          
          <div className="max-w-2xl">
            {/* Tag / Eyebrow */}
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] mb-3">
              <svg 
                className="w-3.5 h-3.5 text-[#1e462f]" 
                fill="none" 
                viewBox="0 0 24 24" 
                strokeWidth={2} 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" 
                />
              </svg>
              <span>Botanical Apothecary</span>
            </div>

            {/* Main Headline */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#143725] tracking-tight leading-[1.18] mb-4">
              Thoughtfully Formulated for Every Step of Your Routine
            </h2>

            {/* Subtitle Description */}
            <p className="text-sm sm:text-base text-[#4a584c] leading-relaxed max-w-xl">
              Each formula is balanced with ethical cold-pressed plant oils and botanical butters to seal moisture and nourish your scalp.
            </p>
          </div>

          {/* Concierge Ordering Info Box */}
          <div className="bg-[#ede8dc]/80 backdrop-blur-xs border border-[#ded7c8] rounded-xl p-4 sm:p-5 max-w-xs flex-shrink-0 shadow-2xs">
            <div className="flex items-center gap-2 text-[#143725] text-xs sm:text-sm font-semibold mb-1">
              <svg className="w-4 h-4 text-[#163826] flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v5.018z" />
              </svg>
              <span>Concierge Ordering</span>
            </div>
            <p className="text-[11px] sm:text-xs text-[#526154] leading-relaxed">
              All orders are fulfilled directly with personalized care guidance via WhatsApp.
            </p>
          </div>

        </div>

        {/* 5 Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {products.map((product) => {
            const whatsappLink = getWhatsAppLink(
              `Hello ABD Naturals, I would like to inquire about and order: ${product.title}`
            );

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#e6dfd1] shadow-2xs hover:shadow-md hover:border-[#d4caba] transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Top Image Container with Size Pill - Filling the card attractively */}
                  <div className="relative w-full aspect-[4/3] sm:aspect-[1/1] lg:aspect-[4/5] rounded-xl overflow-hidden mb-3.5 bg-[#f6eee2] border border-[#ebe1cf] shadow-2xs">
                    <span className="absolute top-2.5 left-2.5 z-10 bg-white/95 backdrop-blur-xs text-[9px] sm:text-[10px] font-bold text-[#4a5c4b] tracking-wider uppercase px-2.5 py-1 rounded shadow-2xs border border-[#eae3d5]">
                      {product.size}
                    </span>
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                    />
                  </div>

                  {/* Category Pill Tag */}
                  <div className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#617462] mb-1">
                    {product.category}
                  </div>

                  {/* Product Title */}
                  <h3 className="font-serif text-sm sm:text-base font-bold text-[#143725] leading-snug mb-2 group-hover:text-[#0b2416] transition-colors">
                    {product.title}
                  </h3>

                  {/* Product Benefit Description */}
                  <p className="text-[11px] sm:text-xs text-[#556658] leading-relaxed mb-4">
                    {product.description}
                  </p>
                </div>

                {/* Bottom Section: Price & Order Action */}
                <div className="pt-2 border-t border-[#f1ebe0]">
                  <div className="text-[10px] font-bold tracking-wider uppercase text-[#5a6b5c] mb-2.5">
                    PRICING{" "}
                    <span className="text-[#143725] font-semibold">
                      {product.pricing}
                    </span>
                  </div>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 bg-[#163826] hover:bg-[#102b1d] text-white text-[11px] sm:text-xs font-semibold py-2.5 px-3 rounded-lg shadow-2xs hover:shadow transition-all"
                  >
                    <svg
                      className="w-3.5 h-3.5 text-[#25D366] fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                    </svg>
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

