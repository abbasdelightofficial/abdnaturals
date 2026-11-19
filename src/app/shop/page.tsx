"use client";

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getWhatsAppLink } from "@/lib/constants";

interface Product {
  id: string;
  size: string;
  category: string;
  categoryFilter: string;
  title: string;
  description: string;
  bestFor: string;
  keyIngredients: string;
  pricing: string;
  image: string;
}

const allProducts: Product[] = [
  {
    id: "whipped-butter",
    size: "150ML JAR",
    category: "SEAL & PROTECT",
    categoryFilter: "sealants",
    title: "Whipped Botanical Hair Butter",
    description:
      "A rich, cloud-like butter that melts effortlessly into your strands. Locks in moisture for days so your curls stay soft, juicy, and protected from snapping.",
    bestFor: "Thick coils, dry ends, twist-outs, and braid-outs",
    keyIngredients: "Raw Shea Butter, Pure Chebe Extract, Baobab Oil",
    pricing: "[Price on Request]",
    image: "/images/products/product-1.png",
  },
  {
    id: "clarifying-shampoo",
    size: "250ML PUMP",
    category: "CLEANSE & CLARIFY",
    categoryFilter: "cleansers",
    title: "Gentle Clarifying Shampoo",
    description:
      "Cleanses your scalp deeply to remove sweat and heavy product buildup without stripping away the natural oils your hair needs to stay elastic.",
    bestFor: "Itchy scalps, product buildup, refreshing dull curls",
    keyIngredients: "Tea Tree, Rosemary Water, Aloe Leaf Juice",
    pricing: "[Price on Request]",
    image: "/images/products/product-2.png",
  },
  {
    id: "leave-in-conditioner",
    size: "250ML PUMP",
    category: "HYDRATE & DETANGLE",
    categoryFilter: "conditioners",
    title: "Hydrating Leave-In Conditioner",
    description:
      "A lightweight botanical moisture milk that gives your hair instant slip. Makes combing through knots smooth, gentle, and completely painless.",
    bestFor: "Daily moisture boost, gentle finger-detangling, refreshing wash-and-gos",
    keyIngredients: "Aloe Vera, Slippery Elm Bark, Sweet Almond Oil",
    pricing: "[Price on Request]",
    image: "/images/products/product-3.png",
  },
  {
    id: "moisture-conditioner",
    size: "250ML PUMP",
    category: "NOURISH & SMOOTH",
    categoryFilter: "conditioners",
    title: "Moisture-Rich Conditioner",
    description:
      "A velvety rinse-out treatment that coats each strand in rich hydration. Smooths down rough cuticles to leave your curls silky, soft, and easy to manage.",
    bestFor: "Post-shampoo deep replenishment, improving curl elasticity",
    keyIngredients: "Hibiscus Flower Extract, Argan Oil, Marshmallow Root",
    pricing: "[Price on Request]",
    image: "/images/products/product-4.png",
  },
  {
    id: "herbal-serum",
    size: "30ML DROPPER",
    category: "STIMULATE & SOOTHE",
    categoryFilter: "serums",
    title: "Nourishing Herbal Scalp Serum",
    description:
      "A potent herbal drop formulated to wake up sleepy follicles, soothe dry itchy patches, and lock in glossy, lightweight shine along your edges.",
    bestFor: "Thinning edges, flaky scalps, soothing protective styles",
    keyIngredients: "Rosemary Oil, Jamaican Black Castor, Moringa Oil",
    pricing: "[Price on Request]",
    image: "/images/products/product-5.png",
  },
  {
    id: "complete-bundle",
    size: "FULL 5-PIECE SET",
    category: "THE COMPLETE REGIMEN",
    categoryFilter: "bundles",
    title: "The Moisture Mastery Routine Bundle",
    description:
      "All 5 foundational formulas working together as a complete routine: Cleanse, Condition, Detangle, Seal, and Stimulate. Everything your curls need from wash day to the next.",
    bestFor: "A complete, worry-free routine reset for thriving natural hair",
    keyIngredients: "Full Botanical Apothecary Suite",
    pricing: "[Bundle Special Pricing]",
    image: "/images/philosophy-apothecary.png",
  },
];

export default function ShopPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filtered =
    selectedFilter === "all"
      ? allProducts
      : allProducts.filter((p) => p.categoryFilter === selectedFilter);

  return (
    <div className="min-h-screen bg-[#FAF7F0] flex flex-col selection:bg-[#d8e8dc] selection:text-[#173a28]">
      <Navbar />

      <main className="flex-1">
        {/* Page Hero */}
        <section className="relative py-14 sm:py-20 border-b border-[#ece6d8]/80 overflow-hidden">
          <div 
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#f2e9cb]/30 rounded-full blur-3xl -z-10"
            aria-hidden="true" 
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-[#d7e9db] text-[#19402a] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#c4ddc9] mb-4">
              <span>Botanical Hair Care Catalog</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#143725] tracking-tight mb-4">
              Simple, Honest Hair Care For Thriving Coils
            </h1>

            <p className="text-sm sm:text-base text-[#4a584c] max-w-2xl mx-auto leading-relaxed">
              Formulated to take the frustration out of textured hair care. No harsh sulfates, no silicone coatings, just real plant nutrition that keeps your crown soft and hydrated.
            </p>

            {/* Concierge Ordering Banner */}
            <div className="mt-8 inline-flex items-center gap-3 bg-[#ede7dc]/80 border border-[#ddd5c5] rounded-full px-5 py-2.5 text-xs text-[#204932] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              <span className="font-medium">
                Concierge WhatsApp Ordering: Get personalized hair advice with every order.
              </span>
            </div>
          </div>
        </section>

        {/* Filter Pills */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {[
              { id: "all", label: "All Products" },
              { id: "sealants", label: "Butters & Sealants" },
              { id: "conditioners", label: "Leave-Ins & Conditioners" },
              { id: "cleansers", label: "Clarifying Shampoo" },
              { id: "serums", label: "Scalp Serums" },
              { id: "bundles", label: "Routine Bundles" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id)}
                className={`text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 rounded-full transition-all cursor-pointer ${
                  selectedFilter === tab.id
                    ? "bg-[#163826] text-white shadow-xs"
                    : "bg-white text-[#4a584c] border border-[#e4ded0] hover:border-[#163826]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* Product Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filtered.map((product) => {
              const whatsappOrderUrl = getWhatsAppLink(
                `Hello ABD Naturals, I would like to order: ${product.title} (${product.size}). Can you provide price and delivery details?`
              );

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl p-5 sm:p-6 border border-[#e6dfd1] shadow-2xs hover:shadow-md hover:border-[#d4caba] transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Image Box */}
                    <div className="relative w-full aspect-[4/3] rounded-xl bg-[#faf6ee] p-4 flex items-center justify-center overflow-hidden mb-4 border border-[#f0ebd9]">
                      <span className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-xs text-[10px] font-bold text-[#556956] tracking-wider uppercase px-2.5 py-1 rounded shadow-2xs border border-[#eae3d5]">
                        {product.size}
                      </span>
                      <div className="relative w-full h-full">
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          className="object-contain object-center group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>

                    {/* Category */}
                    <div className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#617462] mb-1.5">
                      {product.category}
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#143725] leading-snug mb-2.5">
                      {product.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-[#556658] leading-relaxed mb-4">
                      {product.description}
                    </p>

                    {/* Product Details Specs */}
                    <div className="bg-[#FAF7F0] rounded-xl p-3 mb-5 border border-[#ede7d8] space-y-1.5 text-xs">
                      <div>
                        <span className="font-semibold text-[#143725]">Best For: </span>
                        <span className="text-[#556658]">{product.bestFor}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-[#143725]">Key Botanicals: </span>
                        <span className="text-[#556658]">{product.keyIngredients}</span>
                      </div>
                    </div>
                  </div>

                  {/* Order Footer */}
                  <div className="pt-3 border-t border-[#f1ebe0]">
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="text-[#718273] uppercase font-bold tracking-wider">
                        Pricing
                      </span>
                      <span className="text-[#143725] font-semibold">
                        {product.pricing}
                      </span>
                    </div>

                    <a
                      href={whatsappOrderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#163826] hover:bg-[#102b1d] text-white text-xs sm:text-sm font-semibold py-3 px-4 rounded-xl shadow-xs hover:shadow transition-all"
                    >
                      <svg
                        className="w-4 h-4 text-[#25D366] fill-current"
                        viewBox="0 0 24 24"
                      >
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                      </svg>
                      <span>Order via WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

