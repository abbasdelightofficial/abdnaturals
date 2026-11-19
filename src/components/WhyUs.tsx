"use client";

import React from "react";

export default function WhyUs() {
  return (
    <section className="relative bg-[#FAF7F0] py-16 sm:py-24 border-t border-[#ede7d8]/60 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div 
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f2ecdc]/40 rounded-full blur-3xl -z-10"
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          
          {/* Eyebrow */}
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] mb-3">
            Uncompromising Standards
          </div>

          {/* Title */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#143725] tracking-tight mb-4">
            Why ABD Naturals?
          </h2>

          {/* Description */}
          <p className="text-sm sm:text-base text-[#4a584c] leading-relaxed max-w-2xl mx-auto font-normal">
            Built on an honest understanding of textured hair biology—cultivating healthy scalp environments, long-lasting moisture, and true breakage prevention.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          
          {/* Card 1: Thoughtful Formulations */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#e6dfd1] shadow-2xs hover:shadow-md hover:border-[#d4caba] transition-all flex flex-col justify-start">
            <div className="w-10 h-10 rounded-xl bg-[#dce9dc] flex items-center justify-center text-[#1c402e] mb-5">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
              </svg>
            </div>
            <h3 className="font-serif text-lg sm:text-[19px] font-bold text-[#143725] mb-2.5 leading-snug">
              Thoughtful Formulations
            </h3>
            <p className="text-xs sm:text-[13px] text-[#526154] leading-relaxed">
              Pure botanical extracts, ethical plant oils, and clean ingredients balanced without harsh sulfates, drying alcohols, silicones, or synthetic parabens.
            </p>
          </div>

          {/* Card 2: Healthy Routine Support */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#e6dfd1] shadow-2xs hover:shadow-md hover:border-[#d4caba] transition-all flex flex-col justify-start">
            <div className="w-10 h-10 rounded-xl bg-[#dce9dc] flex items-center justify-center text-[#1c402e] mb-5">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
              </svg>
            </div>
            <h3 className="font-serif text-lg sm:text-[19px] font-bold text-[#143725] mb-2.5 leading-snug">
              Healthy Routine Support
            </h3>
            <p className="text-xs sm:text-[13px] text-[#526154] leading-relaxed">
              Simple, repeatable 4-step regimens that make wash days enjoyable and protect fragile ends against premature shedding and mechanical breakage.
            </p>
          </div>

          {/* Card 3: Natural Hair Education */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#e6dfd1] shadow-2xs hover:shadow-md hover:border-[#d4caba] transition-all flex flex-col justify-start">
            <div className="w-10 h-10 rounded-xl bg-[#dce9dc] flex items-center justify-center text-[#1c402e] mb-5">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
            </div>
            <h3 className="font-serif text-lg sm:text-[19px] font-bold text-[#143725] mb-2.5 leading-snug">
              Natural Hair Education
            </h3>
            <p className="text-xs sm:text-[13px] text-[#526154] leading-relaxed">
              Free downloadable guides, 1-on-1 consultations, and clear hair science to empower you with an intimate understanding of your porosity and pattern.
            </p>
          </div>

          {/* Card 4: Designed With Purpose */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#e6dfd1] shadow-2xs hover:shadow-md hover:border-[#d4caba] transition-all flex flex-col justify-start">
            <div className="w-10 h-10 rounded-xl bg-[#dce9dc] flex items-center justify-center text-[#1c402e] mb-5">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </div>
            <h3 className="font-serif text-lg sm:text-[19px] font-bold text-[#143725] mb-2.5 leading-snug">
              Designed With Purpose
            </h3>
            <p className="text-xs sm:text-[13px] text-[#526154] leading-relaxed">
              Created intentionally to help women retain length, nurture tensile elasticity, and wear their crowns with effortless joy and dignity.
            </p>
          </div>

        </div>

        {/* Bottom Trust Strip */}
        <div className="bg-[#ede8dc]/80 backdrop-blur-xs border border-[#ded7c8] rounded-xl py-4 px-6 sm:px-8 flex flex-wrap items-center justify-around gap-4 text-xs sm:text-[13px] font-semibold text-[#163826] shadow-2xs">
          
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-[#1c402e] flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
            </svg>
            <span>Zero Harsh Chemicals</span>
          </div>

          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-[#1c402e] flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
            </svg>
            <span>100% Cruelty Free</span>
          </div>

          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-[#1c402e] flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5m14 0-4.091-4.091a2.25 2.25 0 01-.659-1.591V3.104M9.75 3.104a3.75 3.75 0 014.5 0m-4.5 0h4.5M5 14.5c-.83 0-1.5.67-1.5 1.5v3c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5v-3c0-.83-.67-1.5-1.5-1.5H5z" />
            </svg>
            <span>Micro-Batch Blended</span>
          </div>

          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-[#1c402e] flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            <span>Honest Ingredient Integrity</span>
          </div>

        </div>

      </div>
    </section>
  );
}

