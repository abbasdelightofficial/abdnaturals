"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Philosophy() {
  return (
    <section className="relative bg-[#FAF7F0] py-16 sm:py-24 border-t border-[#ede7d8]/60 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div 
        className="pointer-events-none absolute top-1/2 left-0 w-[450px] h-[450px] bg-[#eef4ea]/50 rounded-full blur-3xl -z-10"
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Split Layout: Image on Left, Editorial on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Official ABD Naturals Product Collection */}
          <div className="lg:col-span-5 relative">
            <Link
              href="/shop"
              aria-label="Explore ABD Naturals product collection"
              className="block w-full rounded-[1.75rem] sm:rounded-[2rem] overflow-hidden shadow-lg border border-[#e8e2d4] bg-[#f4eee2] p-2.5 sm:p-3 group"
            >
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {[
                  {
                    src: "/images/products/hair-butter.png",
                    alt: "ABD Naturals Hair Butter",
                  },
                  {
                    src: "/images/products/shampoo.png",
                    alt: "ABD Naturals Botanical Shampoo",
                  },
                  {
                    src: "/images/products/leave-in.png",
                    alt: "ABD Naturals Leave In Conditioner",
                  },
                  {
                    src: "/images/products/hair-serum.png",
                    alt: "ABD Naturals Botanical Hair Serum",
                  },
                ].map((item) => (
                  <div
                    key={item.src}
                    className="relative aspect-square rounded-2xl overflow-hidden bg-[#faf6ee] border border-[#ebe3d3]"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 45vw, 22vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                ))}
              </div>
            </Link>

            {/* Floating Overlapping Badge */}
            <div className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-4 lg:-right-6 bg-[#163826] text-white p-5 sm:p-6 rounded-2xl shadow-xl max-w-[250px] sm:max-w-[280px] z-10 border border-[#234b35]">
              <h4 className="font-serif italic font-normal text-xl sm:text-2xl text-[#f3f7f4] mb-1.5 leading-snug">
                Made With Care
              </h4>
              <p className="text-xs text-[#c1d9c7] leading-relaxed font-normal">
                Gentle everyday hair care created for soft, healthy natural curls.
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Philosophy & Narrative */}
          <div className="lg:col-span-7 flex flex-col items-start pt-4 lg:pt-0">
            
            {/* Tag / Eyebrow */}
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] mb-4">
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
                  d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" 
                />
              </svg>
              <span>What We Believe</span>
            </div>

            {/* Main Headline */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#143725] tracking-tight leading-[1.18] mb-5">
              More Than Hair Care. A Promise to Your Hair.
            </h2>

            {/* Narrative Body */}
            <p className="text-base sm:text-lg text-[#4a584c] leading-relaxed font-normal mb-8 max-w-2xl">
              At ABD Naturals, we believe natural hair is already strong and beautiful. Too many people feel forced to cut or relax their hair just because caring for it feels too hard. We make clean natural products and share simple hair tips so you can enjoy your hair with ease.
            </p>

            {/* 3 Philosophy Pillar Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              
              {/* Card 1 */}
              <div className="bg-white/95 backdrop-blur-xs rounded-2xl p-5 border border-[#e6e0d3] shadow-2xs hover:shadow-md hover:border-[#cfc6b5] transition-all flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-lg bg-[#eaf3ec] flex items-center justify-center text-[#173a28] mb-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#143725] mb-1.5 leading-snug">
                    Gentle &amp; Safe
                  </h3>
                  <p className="text-xs text-[#526154] leading-relaxed">
                    Thoughtfully made to keep your curls strong, soft, and healthy every day.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white/95 backdrop-blur-xs rounded-2xl p-5 border border-[#e6e0d3] shadow-2xs hover:shadow-md hover:border-[#cfc6b5] transition-all flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-lg bg-[#eaf3ec] flex items-center justify-center text-[#173a28] mb-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5m14 0-4.091-4.091a2.25 2.25 0 0 1-.659-1.591V3.104M9.75 3.104a3.75 3.75 0 0 1 4.5 0m-4.5 0h4.5M5 14.5c-.83 0-1.5.67-1.5 1.5v3c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5v-3c0-.83-.67-1.5-1.5-1.5H5Z" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#143725] mb-1.5 leading-snug">
                    Lasting Softness
                  </h3>
                  <p className="text-xs text-[#526154] leading-relaxed">
                    Locks in water and softness for days so your hair feels light, bouncy, and stops breaking.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white/95 backdrop-blur-xs rounded-2xl p-5 border border-[#e6e0d3] shadow-2xs hover:shadow-md hover:border-[#cfc6b5] transition-all flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-lg bg-[#eaf3ec] flex items-center justify-center text-[#173a28] mb-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#143725] mb-1.5 leading-snug">
                    Easy Wash Days
                  </h3>
                  <p className="text-xs text-[#526154] leading-relaxed">
                    Turns stressful wash days into simple, calm steps that help your hair grow well.
                  </p>
                </div>
              </div>

            </div>

            {/* Bottom Action Link */}
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#163826] hover:text-[#0c2418] transition-colors group"
              >
                <span>Read Our Story</span>
                <svg
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

