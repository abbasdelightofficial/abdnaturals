"use client";

import React from "react";
import PendantNavbar from "@/components/PendantNavbar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F0] flex flex-col selection:bg-[#d8e8dc] selection:text-[#173a28]">
      <PendantNavbar />

      <main className="flex-1 pt-4 pb-16 sm:pt-6 sm:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] block mb-2">
              Privacy &amp; Data Protection
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#143725]">
              Privacy Policy
            </h1>
            <p className="text-xs sm:text-sm text-[#556658] mt-2">
              How we collect, protect, and respect your personal information.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#e6dfd1] shadow-xs space-y-7 text-xs sm:text-sm text-[#4a584c] leading-relaxed">
            
            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                1. Our Commitment to Your Privacy
              </h2>
              <p>
                At ABD Naturals, we respect your privacy as much as we respect your crown. We never sell, rent, or trade your personal contact details, hair profile information, or purchasing history with external advertising brokers.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                2. Information We Collect
              </h2>
              <p>
                When you browse our website, request a hair consultation, or order via WhatsApp, we may collect:
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li>Your name, phone/WhatsApp number, delivery address, and email.</li>
                <li>Your self-reported curl texture, porosity, and hair concerns so our team can provide tailored care advice.</li>
                <li>Basic website interaction data to keep our site fast and responsive.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                3. Secure Ordering &amp; WhatsApp Interactions
              </h2>
              <p>
                Conversations held via WhatsApp are subject to WhatsApp&apos;s end-to-end encryption. Any delivery details shared with our concierge team are strictly used for dispatching your packages and offering follow-up routine support.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                4. Contacting Our Data Officer
              </h2>
              <p>
                If you have questions about your stored data, or wish to update or delete your details from our records, email us anytime at <a href="mailto:abdnaturalss@gmail.com" className="text-[#143725] font-semibold underline">abdnaturalss@gmail.com</a>.
              </p>
            </section>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

