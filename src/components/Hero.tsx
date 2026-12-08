"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[92vh] lg:min-h-screen flex flex-col justify-end overflow-hidden bg-[#0a1d13]">
      {/* Full-Bleed Editorial Portrait Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-editorial-afro.jpg"
          alt="Woman with a lush, radiant natural afro representing ABD Naturals"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-[50%_24%] scale-[1.01] brightness-[0.88] contrast-[1.06] saturate-[0.94]"
        />

        {/* Luxury Botanical-Obsidian Color Grading & Atmospheric Vignettes */}
        {/* Top gradient for crisp logo & dangling pendant contrast */}
        <div
          className="absolute inset-x-0 top-0 h-60 bg-gradient-to-b from-[#071810]/85 via-[#091e14]/40 to-transparent"
          aria-hidden="true"
        />
        {/* Side framing vignettes for cinematic focus on the subject */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_28%,rgba(7,24,16,0.72)_100%)]"
          aria-hidden="true"
        />
        {/* Deep emerald-tinted bottom gradient for luminous headline & CTA clarity */}
        <div
          className="absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#06150d]/95 via-[#0a2116]/65 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Centered Luxury Editorial Content */}
      <div className="relative z-10 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-52 sm:pt-60 pb-10 sm:pb-14 lg:pb-16 text-center flex flex-col items-center">
        {/* Subtle Gold Eyebrow */}
        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.34em] text-[#e4c475] mb-4 drop-shadow-xs">
          Botanical Hair Care &amp; Education
        </p>

        {/* Main Editorial Headline */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-medium tracking-tight text-[#FAF7F0] leading-[1.08] mb-4 drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
          Your Crown Deserves{" "}
          <span className="italic font-normal text-[#f5e6c4]">
            Thoughtful Care.
          </span>
        </h1>

        {/* Refined Single-Sentence Lead */}
        <p className="text-sm sm:text-base text-[#e6ece7]/90 max-w-xl mx-auto leading-relaxed font-normal mb-8 drop-shadow-xs">
          Artisanal African botanicals crafted to nourish your scalp, seal lasting moisture, and celebrate your natural hair journey.
        </p>

        {/* Architectural Luxury CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
          <Link
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-[#FAF7F0] hover:bg-white text-[#102b1d] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] px-9 py-4 border border-[#FAF7F0] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5"
          >
            Explore Our Products
          </Link>

          <Link
            href="/about"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent hover:bg-[#FAF7F0]/12 text-[#FAF7F0] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] px-8 py-4 border border-[#FAF7F0]/60 backdrop-blur-xs transition-all duration-300 hover:border-[#FAF7F0]"
          >
            Discover Our Story
          </Link>
        </div>

        {/* Quiet Botanical Purity Signature */}
        <div className="mt-10 sm:mt-12 pt-5 border-t border-[#FAF7F0]/15 w-full max-w-2xl flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#dce5de]/80">
          <span>100% Botanical Extracts</span>
          <span className="hidden sm:inline text-[#e4c475]/60" aria-hidden="true">
            •
          </span>
          <span>Zero Harmful Sulfates</span>
          <span className="hidden sm:inline text-[#e4c475]/60" aria-hidden="true">
            •
          </span>
          <span>Moisture Retention Focus</span>
        </div>
      </div>
    </section>
  );
}
