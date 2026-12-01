"use client";

import React from "react";
import PendantNavbar from "@/components/PendantNavbar";
import Footer from "@/components/Footer";

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F0] flex flex-col selection:bg-[#d8e8dc] selection:text-[#173a28]">
      <PendantNavbar />

      <main className="flex-1 pt-4 pb-16 sm:pt-6 sm:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] block mb-2">
              Customer Care &amp; Fulfilment
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#143725]">
              Shipping &amp; Delivery Policy
            </h1>
            <p className="text-xs sm:text-sm text-[#556658] mt-2">
              Clear, transparent delivery information for your ABD Naturals orders.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#e6dfd1] shadow-xs space-y-8 text-xs sm:text-sm text-[#4a584c] leading-relaxed">
            
            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                1. Order Processing &amp; Concierge Fulfillment
              </h2>
              <p>
                Every ABD Naturals order is prepared in fresh micro-batches to guarantee botanical potency. Once you confirm your order via our WhatsApp concierge or online checkout, our dispatch team packages your items within 24–48 business hours. You will receive direct tracking updates right in your WhatsApp chat.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                2. Delivery Timelines
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong className="text-[#143725]">Lagos &amp; Abuja Metro:</strong> 1 to 2 business days. Same-day expedited dispatch available upon request on WhatsApp.</li>
                <li><strong className="text-[#143725]">Other Nigerian States:</strong> 2 to 4 business days via verified doorstep courier partners.</li>
                <li><strong className="text-[#143725]">West Africa &amp; International:</strong> 5 to 9 business days via express courier (DHL / FedEx). Duties and local taxes, if any, are calculated upon arrival.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                3. Damaged or Missing Items Guarantee
              </h2>
              <p>
                We inspect every amber glass bottle and jar before sealing. If any item arrives damaged, cracked, or leaking during transit, simply send us a photo on WhatsApp within 48 hours of delivery and our team will issue an immediate replacement at zero cost to you.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                4. Routine Happiness &amp; Returns
              </h2>
              <p>
                Because our formulas are natural, handcrafted personal apothecary cosmetics, we cannot accept returns of opened jars for hygiene reasons. However, our main priority is your hair health—if a product isn&apos;t feeling right for your curl porosity, reach out to our WhatsApp team and we will work with you 1-on-1 to adjust your routine.
              </p>
            </section>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

