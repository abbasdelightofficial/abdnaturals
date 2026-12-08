"use client";

import React from "react";
import Footer from "@/components/Footer";

export default function ShippingPage() {
  return (
    <div className="flex-1 bg-[#FAF7F0] flex flex-col">
      <main className="flex-1 pt-4 pb-16 sm:pt-6 sm:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] block mb-2">
              Delivery Information
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#143725]">
              Shipping &amp; Delivery
            </h1>
            <p className="text-xs sm:text-sm text-[#556658] mt-2">
              Simple, clear delivery details for your ABD Naturals orders.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#e6dfd1] shadow-xs space-y-8 text-xs sm:text-sm text-[#4a584c] leading-relaxed">
            
            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                1. Preparing Your Order
              </h2>
              <p>
                Every ABD Naturals order is packed fresh. Once you confirm your order on WhatsApp, our team packs and sends it out within 1 to 2 working days. We send your delivery updates straight to your WhatsApp chat.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                2. Delivery Times
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong className="text-[#143725]">Lagos &amp; Abuja:</strong> 1 to 2 working days. Faster same day delivery is available on request on WhatsApp.</li>
                <li><strong className="text-[#143725]">Other Nigerian States:</strong> 2 to 4 working days through trusted delivery riders and couriers.</li>
                <li><strong className="text-[#143725]">Outside Nigeria:</strong> 5 to 9 working days via DHL or FedEx.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                3. Damaged or Missing Items
              </h2>
              <p>
                We check every bottle and jar before sealing your package. If anything arrives broken or leaking, just send us a photo on WhatsApp within 48 hours and we will replace it for free.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                4. Returns &amp; Hair Help
              </h2>
              <p>
                For hygiene reasons, we cannot accept returns on opened bottles or jars. Still, we want you to love your hair. If a product does not feel right for you, message us on WhatsApp and we will happily guide you on how to get the best results.
              </p>
            </section>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

