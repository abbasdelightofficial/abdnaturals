"use client";

import React from "react";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="flex-1 bg-[#FAF7F0] flex flex-col">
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
                1. Our Promise About Your Privacy
              </h2>
              <p>
                At ABD Naturals, we keep your personal details safe. We never sell or share your phone number, email, address, or order history with outside companies.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                2. Details We Collect
              </h2>
              <p>
                When you chat with us or place an order on WhatsApp, we only ask for:
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li>Your name, WhatsApp number, delivery address, and email.</li>
                <li>Your hair type and hair goals so we can suggest the best products for you.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                3. Safe WhatsApp Orders
              </h2>
              <p>
                Your WhatsApp chats stay private. We only use your delivery address and contact details to send your package and check in on how your hair is doing.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#143725] mb-2.5">
                4. Questions About Your Details
              </h2>
              <p>
                If you ever want to update or remove your details from our records, send us an email anytime at <a href="mailto:abdnaturalss@gmail.com" className="text-[#143725] font-semibold underline">abdnaturalss@gmail.com</a>.
              </p>
            </section>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

