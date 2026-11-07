"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAF7F0] pt-6 pb-16 lg:py-16">
      
      {/* Subtle organic background ambient glow */}
      <div 
        className="pointer-events-none absolute top-10 right-1/4 w-[500px] h-[500px] bg-[#f2e9cb]/35 rounded-full blur-3xl -z-10"
        aria-hidden="true" 
      />
      <div 
        className="pointer-events-none absolute bottom-0 left-10 w-[400px] h-[400px] bg-[#e1ebd9]/30 rounded-full blur-3xl -z-10"
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Editorial & Value Props */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-7">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 bg-[#d7e9db] text-[#19402a] px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider uppercase border border-[#c4ddc9]">
              <svg 
                className="w-3.5 h-3.5 text-[#19402a]" 
                fill="none" 
                viewBox="0 0 24 24" 
                strokeWidth={2} 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918" 
                />
              </svg>
              <span>Botanical Hair Care & Education</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#143725] leading-[1.12]">
              Your Natural Hair Deserves{" "}
              <span className="block mt-1">Thoughtful Care.</span>
            </h1>

            {/* Subheadline / Paragraph */}
            <p className="text-base sm:text-lg text-[#4a584c] leading-relaxed max-w-xl font-normal">
              Healthy natural hair starts with the right care. Discover thoughtfully developed products designed to support your natural hair journey through artisanal botanical efficacy.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2.5 bg-[#173a28] hover:bg-[#112d1f] text-white text-sm font-medium px-6 sm:px-7 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all group"
              >
                <span>Explore Our Products</span>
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

              <Link
                href="/about"
                className="inline-flex items-center bg-[#eae4d5] hover:bg-[#e0d9c7] text-[#173a28] text-sm font-medium px-6 sm:px-7 py-3.5 rounded-full transition-colors"
              >
                <span>Discover Our Story</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3 text-xs sm:text-[13px] font-semibold text-[#183d29]">
              
              {/* Badge 1: 100% Botanical Extracts */}
              <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full border border-[#e4ded0] shadow-xs">
                <svg
                  className="w-4 h-4 text-[#204932] flex-shrink-0"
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
                <span>100% BOTANICAL EXTRACTS</span>
              </div>

              {/* Badge 2: Zero Harmful Sulfates */}
              <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full border border-[#e4ded0] shadow-xs">
                <svg
                  className="w-4 h-4 text-[#204932] flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <span>ZERO HARMFUL SULFATES</span>
              </div>

              {/* Badge 3: Moisture Retention Focus */}
              <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full border border-[#e4ded0] shadow-xs">
                <svg
                  className="w-4 h-4 text-[#204932] flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3.102c.315 0 .62.124.847.346 2.37 2.316 6.153 6.643 6.153 10.552 0 3.866-3.134 7-7 7s-7-3.134-7-7c0-3.909 3.783-8.236 6.153-10.552a1.2 1.2 0 0 1 .847-.346Z"
                  />
                </svg>
                <span>MOISTURE RETENTION FOCUS</span>
              </div>

            </div>

          </div>

          {/* Right Column: Hero Visual Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] sm:max-w-[480px] aspect-[4/5] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-[#fffdf7]">
              
              {/* Background Model Image */}
              <Image
                src="/images/hero-model.webp"
                alt="Woman with healthy, voluminous natural afro curls"
                fill
                className="object-cover object-center scale-[1.02] hover:scale-105 transition-transform duration-700"
                priority
              />

              {/* Subtle bottom shadow vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

              {/* Floating Bottom Card Banner */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 bg-[#eae7de]/92 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-[#ded8cb]/80 shadow-lg flex items-center justify-between">
                
                {/* Left branding mark */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#183a28] flex items-center justify-center flex-shrink-0 shadow-sm">
                    <svg
                      className="w-5 h-5 text-[#dbe8dc]"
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
                  </div>
                  <div>
                    <h3 className="font-serif text-sm sm:text-base font-bold text-[#163826] leading-tight">
                      Rooted in Nature
                    </h3>
                    <p className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#546556] mt-0.5">
                      Made with Purpose
                    </p>
                  </div>
                </div>

                {/* Right Badge */}
                <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase text-[#3e5242] border-l border-[#cecbbf] pl-4">
                  Pure Formulation
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

