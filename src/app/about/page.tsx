"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import PendantNavbar from "@/components/PendantNavbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F0] flex flex-col selection:bg-[#d8e8dc] selection:text-[#173a28]">
      <PendantNavbar />

      <main className="flex-1">
        {/* About Hero */}
        <section className="relative pt-4 pb-14 sm:pt-6 sm:pb-20 border-b border-[#ece6d8]/80 overflow-hidden">
          <div 
            className="pointer-events-none absolute top-10 left-10 w-[500px] h-[500px] bg-[#eef4ea]/50 rounded-full blur-3xl -z-10"
            aria-hidden="true" 
          />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-[#d7e9db] text-[#19402a] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#c4ddc9] mb-4">
              <span>Our Story &amp; Origins</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#143725] tracking-tight mb-6">
              Created Out of Love For Every Natural Crown
            </h1>

            <p className="text-base sm:text-lg text-[#4a584c] leading-relaxed font-normal">
              Managing natural hair should never feel like an endless battle against dryness, shedding, or frustration. ABD Naturals was born to give your coils the deep, honest nourishment they deserve.
            </p>
          </div>
        </section>

        {/* Narrative & Story Split */}
        <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Image with Authentic Tag */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden shadow-lg border border-[#e8e2d4]">
                <Image
                  src="/images/philosophy-apothecary.png"
                  alt="Artisanal African botanical oils"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-6 -right-3 sm:-bottom-8 sm:-right-4 bg-[#163826] text-white p-5 rounded-2xl shadow-xl max-w-[260px] border border-[#234b35]">
                <h4 className="font-serif italic font-normal text-xl text-[#f3f7f4] mb-1">
                  Rooted in Nature
                </h4>
                <p className="text-xs text-[#c1d9c7] leading-relaxed">
                  Ethically crafted with organic, fair-trade African botanicals.
                </p>
              </div>
            </div>

            {/* Right Editorial Story */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241]">
                Why We Started
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143725] leading-tight">
                No Gimmicks. No Broken Promises. Just Real Botanical Nutrition.
              </h2>

              <p className="text-sm sm:text-base text-[#4a584c] leading-relaxed">
                Like so many natural hair wearers, we spent years buying products that promised miracles on the label, only to leave our hair dry a few hours later. Thick creams clogged our scalps, synthetic silicones created fake shine while blocking out real water, and wash days turned into stressful chores.
              </p>

              <p className="text-sm sm:text-base text-[#4a584c] leading-relaxed">
                We realized that healthy textured hair doesn’t need 15 complicated steps or harsh laboratory chemicals. It needs high-slip hydration to protect strands from snapping, natural humectants that draw in moisture, and time-tested plant butters that lock that moisture in for days.
              </p>

              <div className="pt-2">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 bg-[#173a28] hover:bg-[#112d1f] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full shadow-xs hover:shadow transition-all"
                >
                  <span>Explore Our Formulations</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </div>

          </div>
        </section>

        {/* 3 Core Commitments */}
        <section className="bg-[#FAF6EE] py-16 sm:py-24 border-y border-[#ece6d8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143725] mb-3">
                Our 3 Non-Negotiable Standards
              </h2>
              <p className="text-sm text-[#526154]">
                Everything we formulate is held to the highest standard of purity and curl efficacy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#e6dfd1] shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-[#dce9dc] flex items-center justify-center text-[#1c402e] mb-4">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#143725] mb-2">
                  100% Honest Ingredients
                </h3>
                <p className="text-xs sm:text-[13px] text-[#556658] leading-relaxed">
                  We never use cheap fillers, drying petroleum, or disguised parabens. Every single drop in our bottles serves a purpose for your hair and scalp.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#e6dfd1] shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-[#dce9dc] flex items-center justify-center text-[#1c402e] mb-4">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#143725] mb-2">
                  Proven Moisture Retention
                </h3>
                <p className="text-xs sm:text-[13px] text-[#556658] leading-relaxed">
                  Natural hair snaps when it dries out. We design moisture-sealing formulas that keep your strands soft, pliable, and resilient between wash days.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#e6dfd1] shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-[#dce9dc] flex items-center justify-center text-[#1c402e] mb-4">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#143725] mb-2">
                  Ethical African Heritage
                </h3>
                <p className="text-xs sm:text-[13px] text-[#556658] leading-relaxed">
                  We partner directly with women-led artisan cooperatives across Africa to source unrefined Shea, authentic Chébé, and cold-pressed Baobab sustainably.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Ethical Sourcing Breakdown */}
        <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] mb-2">
              Where Our Botanicals Come From
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143725]">
              Harvested With Care Across Africa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-white p-6 rounded-2xl border border-[#e6dfd1]">
              <span className="text-3xl mb-3 block">🌿</span>
              <h4 className="font-serif text-base font-bold text-[#143725] mb-1">Authentic Chébé</h4>
              <p className="text-xs text-[#6b7b6c] font-semibold mb-2">Chad</p>
              <p className="text-xs text-[#526154] leading-relaxed">
                Renowned for centuries for its ability to lubricate hair shafts, eliminate mechanical breakage, and lock in moisture.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#e6dfd1]">
              <span className="text-3xl mb-3 block">🌰</span>
              <h4 className="font-serif text-base font-bold text-[#143725] mb-1">Cold-Pressed Shea Butter</h4>
              <p className="text-xs text-[#6b7b6c] font-semibold mb-2">West Africa</p>
              <p className="text-xs text-[#526154] leading-relaxed">
                Hand-harvested by local women&apos;s cooperatives. Packed with fatty acids that form a protective shield against moisture loss.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#e6dfd1]">
              <span className="text-3xl mb-3 block">🌳</span>
              <h4 className="font-serif text-base font-bold text-[#143725] mb-1">Pure Baobab Oil</h4>
              <p className="text-xs text-[#6b7b6c] font-semibold mb-2">Senegal &amp; Ghana</p>
              <p className="text-xs text-[#526154] leading-relaxed">
                Known as the Tree of Life. Rich in omega 3, 6, and 9 to intensely condition dry scalp and restore curl elasticity.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

