"use client";

import React, { useState } from "react";
import Image from "next/image";
import Footer from "@/components/Footer";
import { PRODUCTS, ROUTINE_STEPS } from "@/lib/products";
import { getWhatsAppLink } from "@/lib/constants";

export default function ShopPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [expandedUsageId, setExpandedUsageId] = useState<string | null>(null);

  const filtered =
    selectedFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.categoryFilter === selectedFilter);

  const fullRoutineWhatsappUrl = getWhatsAppLink(
    "Hello ABD Naturals! I would like to order the Complete 5-Step Botanical Hair Care Routine (Shampoo, Conditioner, Leave-In, Hair Butter, and Scalp Serum). Please share bundle pricing and delivery details."
  );

  return (
    <div className="flex-1 bg-[#FAF7F0] flex flex-col">
      <main className="flex-1">
        {/* Page Hero */}
        <section className="relative pt-4 pb-14 sm:pt-6 sm:pb-16 border-b border-[#ece6d8]/80 overflow-hidden">
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#f2e9cb]/30 rounded-full blur-3xl -z-10"
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-[#d7e9db] text-[#19402a] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#c4ddc9] mb-4">
              <span>Botanical Hair Care Catalogue</span>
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
              { id: "all", label: `All Products (${PRODUCTS.length})` },
              { id: "sealants", label: "Butters & Hair Food" },
              { id: "conditioners", label: "Leave-Ins & Conditioners" },
              { id: "cleansers", label: "Shampoos" },
              { id: "serums", label: "Scalp Serums" },
              { id: "styling", label: "Styling & Hold" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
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
              const isUsageOpen = expandedUsageId === product.id;

              return (
                <div
                  key={product.id}
                  id={product.id}
                  className="scroll-mt-28 bg-white rounded-2xl p-5 sm:p-6 border border-[#e6dfd1] shadow-2xs hover:shadow-md hover:border-[#d4caba] transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Image Box - Filling the card attractively with high-resolution presentation */}
                    <div className="relative w-full aspect-[4/3] sm:aspect-[1/1] rounded-2xl overflow-hidden mb-5 bg-[#f6eee2] border border-[#ebe1cf] shadow-2xs">
                      <span className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-xs text-[10px] font-bold text-[#4a5c4b] tracking-wider uppercase px-2.5 py-1 rounded shadow-xs border border-[#eae3d5]">
                        {product.size}
                      </span>
                      <span className="absolute top-3 right-3 z-10 bg-[#163826]/90 backdrop-blur-xs text-[10px] font-bold text-[#fed485] tracking-wider uppercase px-2.5 py-1 rounded shadow-xs">
                        {product.routineStep <= 5
                          ? `Step ${product.routineStep}`
                          : "Specialty"}
                      </span>
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>

                    {/* Category */}
                    <div className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#617462] mb-1.5">
                      {product.category}
                    </div>

                    {/* Title */}
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] leading-snug mb-2.5">
                      {product.title}
                    </h2>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-[#556658] leading-relaxed mb-4">
                      {product.description}
                    </p>

                    {/* Product Details Specs */}
                    <div className="bg-[#FAF7F0] rounded-xl p-3.5 mb-4 border border-[#ede7d8] space-y-2 text-xs">
                      <div>
                        <span className="font-semibold text-[#143725]">Best For: </span>
                        <span className="text-[#556658]">{product.bestFor}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-[#143725] block mb-1.5">
                          Key Botanicals:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {product.keyIngredients.map((ing) => (
                            <span
                              key={ing}
                              className="inline-block bg-white border border-[#e3dccb] text-[#284834] text-[10px] font-semibold px-2 py-0.5 rounded-full"
                            >
                              {ing}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Expandable How to Use */}
                    <div className="mb-5">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedUsageId(isUsageOpen ? null : product.id)
                        }
                        aria-expanded={isUsageOpen}
                        className="w-full flex items-center justify-between text-xs font-semibold text-[#163826] hover:text-[#0d2417] py-1.5 cursor-pointer"
                      >
                        <span>How to Use in Your Routine</span>
                        <span className="text-sm leading-none">
                          {isUsageOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isUsageOpen && (
                        <p className="text-xs text-[#526154] leading-relaxed pt-1.5 pb-1 border-t border-[#f0ebd9]">
                          {product.howToUse}
                        </p>
                      )}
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
                        aria-hidden="true"
                      >
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                      </svg>
                      <span>Order via WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Complete 5-Step Moisture Routine Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
          <div className="bg-[#f3eee2] rounded-3xl p-6 sm:p-10 border border-[#e3dac7]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] mb-2">
                  The Complete System
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#143725]">
                  How All 5 Formulas Work Together
                </h2>
                <p className="text-xs sm:text-sm text-[#526154] mt-1 max-w-xl">
                  A simple, repeatable wash-to-seal routine designed so your curls stay hydrated, soft, and protected all week.
                </p>
              </div>

              <a
                href={fullRoutineWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#163826] hover:bg-[#102b1d] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full shadow-sm hover:shadow transition-all flex-shrink-0"
              >
                <span>Order Full 5-Step Routine on WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {ROUTINE_STEPS.map((step) => (
                <a
                  key={step.id}
                  href={`#${step.id}`}
                  className="bg-white/90 hover:bg-white rounded-2xl p-4 border border-[#e5decb] hover:border-[#b8933b] transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#9c7e3b] mb-1">
                      Step 0{step.routineStep}
                    </span>
                    <h3 className="font-serif text-sm font-bold text-[#143725] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[11px] text-[#556658] leading-relaxed">
                      {step.category}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
