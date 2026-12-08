"use client";

import React from "react";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="flex-1 bg-[#FAF7F0] flex flex-col">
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
                1. Using Our Website
              </h2>
              <p>
                By visiting our website, reading our Hair Journal, or buying products from ABD Naturals, you agree to these simple and fair terms.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                2. Natural Hair Care Note
              </h2>
              <p>
                Our products are made with pure natural oils, butters, and African plant extracts. Even though they are gentle, we always recommend testing a tiny amount on a small spot of skin first. Our hair tips are meant to help your daily routine and do not replace advice from a doctor.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                3. Prices &amp; Orders
              </h2>
              <p>
                All prices on our website and WhatsApp are listed in Nigerian Naira (NGN). If a price or stock count ever has a small mistake, we will let you know before confirming your order.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                4. Our Brand Content
              </h2>
              <p>
                All photos, logos, product names, and Hair Journal guides on this site belong to ABD Naturals and ABD Group.
              </p>
            </section>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

