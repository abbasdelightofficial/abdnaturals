"use client";

import React from "react";
import PendantNavbar from "@/components/PendantNavbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F0] flex flex-col selection:bg-[#d8e8dc] selection:text-[#173a28]">
      <PendantNavbar />

      <main className="flex-1 pt-4 pb-16 sm:pt-6 sm:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] block mb-2">
              Legal &amp; Usage Terms
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#143725]">
              Terms of Service
            </h1>
            <p className="text-xs sm:text-sm text-[#556658] mt-2">
              Simple, transparent terms governing your use of ABD Naturals products and services.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#e6dfd1] shadow-xs space-y-7 text-xs sm:text-sm text-[#4a584c] leading-relaxed">
            
            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                1. Acceptance of Terms
              </h2>
              <p>
                By visiting our website, reading our Hair Journal, requesting consultations, or purchasing formulas from ABD Naturals (An ABD Group Venture), you agree to these fair and honest terms.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                2. Botanical Cosmetic Notice
              </h2>
              <p>
                Our formulas are crafted with cold-pressed natural oils, organic butters, and African plant extracts. While formulated to be extraordinarily gentle and nourishing for natural hair, we always recommend patch-testing any new botanical product on a small section of skin before full application. Our content and routine advice are educational and do not replace personalized medical advice from a dermatologist.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                3. Pricing &amp; Concierge Orders
              </h2>
              <p>
                All prices quoted via our WhatsApp concierge or catalog are provided in Nigerian Naira (NGN) or local currency. We reserve the right to correct any typographical or inventory errors before order confirmation.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                4. Intellectual Property
              </h2>
              <p>
                All visual assets, trademarks, branding, copy, and Hair Journal educational articles are the proprietary property of ABD Naturals and ABD Group.
              </p>
            </section>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

