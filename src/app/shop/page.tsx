"use client";

import React, { useState } from "react";
import Image from "next/image";
import Footer from "@/components/Footer";
import { COMBOS, PRODUCTS, ROUTINE_STEPS } from "@/lib/products";
import { getWhatsAppLink } from "@/lib/constants";
import { useCart } from "@/components/CartContext";

export default function ShopPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [expandedUsageId, setExpandedUsageId] = useState<string | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const { addItem, openBag } = useCart();

  const filtered =
    selectedFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.categoryFilter === selectedFilter);

  const handleAddToBag = (item: {
    id: string;
    title: string;
    subtitle: string;
    price: number;
    image: string;
    isCombo?: boolean;
  }) => {
    addItem(item);
    setJustAddedId(item.id);
    setTimeout(() => {
      setJustAddedId((current) => (current === item.id ? null : current));
    }, 1400);
  };

  const fullRoutineWhatsappUrl = getWhatsAppLink(
    "Hello ABD Naturals! I would like to order the Complete 5 Step Hair Care Routine (Shampoo, Rinse Out Conditioner, Leave In Conditioner, Hair Butter, and Hair Serum). Please share total price and delivery details."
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
              <span>Our Product Shop</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#143725] tracking-tight mb-4">
              Simple, Natural Care for Happy Curls
            </h1>

            <p className="text-sm sm:text-base text-[#4a584c] max-w-2xl mx-auto leading-relaxed">
              Add your favorite products or combos to your shopping bag, then send your full order straight to WhatsApp in one tap.
            </p>

            {/* Easy Ordering Banner */}
            <div className="mt-8 inline-flex items-center gap-3 bg-[#ede7dc]/80 border border-[#ddd5c5] rounded-full px-5 py-2.5 text-xs text-[#204932] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              <span className="font-medium">
                Add multiple items to your bag and check out easily on WhatsApp.
              </span>
            </div>
          </div>
        </section>

        {/* Ready-Made Combos Section */}
        <section
          id="combos"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] mb-2">
                Curated Sets
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#143725]">
                Ready Made Hair Care Combos
              </h2>
              <p className="text-xs sm:text-sm text-[#526154] mt-1">
                Matched sets built around your exact hair goal.
              </p>
            </div>
            <button
              type="button"
              onClick={openBag}
              className="self-start sm:self-auto inline-flex items-center gap-2 text-xs font-semibold text-[#163826] bg-white hover:bg-[#f3eee2] border border-[#dfd8c7] px-4 py-2 rounded-full transition-colors cursor-pointer"
            >
              <span>Open Shopping Bag</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMBOS.map((combo) => {
              const isAdded = justAddedId === combo.id;
              return (
                <div
                  key={combo.id}
                  id={combo.id}
                  className="bg-white rounded-2xl p-5 sm:p-6 border border-[#e6dfd1] shadow-2xs hover:shadow-md hover:border-[#d4caba] transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Mini Collage of Included Products */}
                    <div
                      className={`grid ${
                        combo.images.length === 2
                          ? "grid-cols-2"
                          : "grid-cols-3"
                      } gap-2 mb-5 p-2 rounded-2xl bg-[#f6eee2] border border-[#ebe1cf]`}
                    >
                      {combo.images.map((src, idx) => (
                        <div
                          key={`${combo.id}-img-${idx}`}
                          className="relative aspect-square rounded-xl overflow-hidden bg-white"
                        >
                          <Image
                            src={src}
                            alt={combo.includes[idx] || combo.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 33vw, 120px"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="inline-block bg-[#d7e9db] text-[#19402a] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2.5">
                      {combo.badge}
                    </div>

                    <h3 className="font-serif text-xl font-bold text-[#143725] mb-2">
                      {combo.title}
                    </h3>

                    <p className="text-xs text-[#556658] leading-relaxed mb-4">
                      {combo.description}
                    </p>

                    <div className="bg-[#FAF7F0] rounded-xl p-3.5 mb-5 border border-[#ede7d8]">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#617462] mb-1.5">
                        Inside This Combo
                      </div>
                      <ul className="space-y-1 text-xs text-[#2d3e31] font-medium">
                        {combo.includes.map((itemName) => (
                          <li key={itemName} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#b8933b] flex-shrink-0" />
                            <span>{itemName}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#f1ebe0]">
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="text-[#718273] uppercase font-bold tracking-wider">
                        Combo Price
                      </span>
                      <span className="text-[#143725] font-bold text-sm">
                        {combo.pricing}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleAddToBag({
                          id: combo.id,
                          title: combo.title,
                          subtitle: combo.includes.join(" + "),
                          price: combo.priceNumber,
                          image: combo.images[0],
                          isCombo: true,
                        })
                      }
                      className={`w-full inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold py-3 px-4 rounded-xl shadow-xs transition-all cursor-pointer ${
                        isAdded
                          ? "bg-[#d7e9db] text-[#143725]"
                          : "bg-[#163826] hover:bg-[#102b1d] text-white hover:shadow"
                      }`}
                    >
                      <span>{isAdded ? "Added to Bag ✓" : "Add Combo to Bag"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Filter Pills */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="text-center mb-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#143725]">
              Single Products
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {[
              { id: "all", label: `All Products (${PRODUCTS.length})` },
              { id: "sealants", label: "Butters & Hair Food" },
              { id: "conditioners", label: "Conditioners" },
              { id: "cleansers", label: "Shampoos" },
              { id: "serums", label: "Mist & Serum" },
              { id: "styling", label: "Styling Gel" },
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
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filtered.map((product) => {
              const whatsappOrderUrl = getWhatsAppLink(
                `Hello ABD Naturals, I would like to order: ${product.title} (${product.size}) at ${product.pricing}. Please share delivery details.`
              );
              const isUsageOpen = expandedUsageId === product.id;
              const isAdded = justAddedId === product.id;

              return (
                <div
                  key={product.id}
                  id={product.id}
                  className="scroll-mt-28 bg-white rounded-2xl p-5 sm:p-6 border border-[#e6dfd1] shadow-2xs hover:shadow-md hover:border-[#d4caba] transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Image Box */}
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
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#143725] leading-snug mb-2.5">
                      {product.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-[#556658] leading-relaxed mb-4">
                      {product.description}
                    </p>

                    {/* Product Details Specs */}
                    <div className="bg-[#FAF7F0] rounded-xl p-3.5 mb-4 border border-[#ede7d8] text-xs">
                      <span className="font-semibold text-[#143725]">
                        Best For:{" "}
                      </span>
                      <span className="text-[#556658]">{product.bestFor}</span>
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
                  <div className="pt-3 border-t border-[#f1ebe0] space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#718273] uppercase font-bold tracking-wider">
                        Price
                      </span>
                      <span className="text-[#143725] font-bold text-sm">
                        {product.pricing}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleAddToBag({
                          id: product.id,
                          title: product.title,
                          subtitle: product.size,
                          price: product.priceNumber,
                          image: product.image,
                        })
                      }
                      className={`w-full inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold py-3 px-4 rounded-xl shadow-xs transition-all cursor-pointer ${
                        isAdded
                          ? "bg-[#d7e9db] text-[#143725]"
                          : "bg-[#163826] hover:bg-[#102b1d] text-white hover:shadow"
                      }`}
                    >
                      <span>{isAdded ? "Added to Bag ✓" : "Add to Bag"}</span>
                    </button>

                    <a
                      href={whatsappOrderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#526154] hover:text-[#143725] py-1 transition-colors"
                    >
                      <span>Or order directly on WhatsApp →</span>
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
                  Easy 5 Step Routine
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#143725]">
                  How Our Main 5 Products Work Together
                </h2>
                <p className="text-xs sm:text-sm text-[#526154] mt-1 max-w-xl">
                  A simple wash day routine that keeps your curls soft, clean, and protected all week.
                </p>
              </div>

              <a
                href={fullRoutineWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#163826] hover:bg-[#102b1d] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full shadow-sm hover:shadow transition-all flex-shrink-0"
              >
                <span>Order Full 5 Step Set on WhatsApp</span>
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
