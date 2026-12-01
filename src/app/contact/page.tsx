"use client";

import React, { useState } from "react";
import PendantNavbar from "@/components/PendantNavbar";
import Footer from "@/components/Footer";
import { SITE_CONFIG, getWhatsAppLink } from "@/lib/constants";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    hairType: "4C",
    concern: "Moisture Retention & Dryness",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate prefilled WhatsApp consultation link with the form data!
    const text = `Hello ABD Naturals! My name is ${formData.name}.
Hair Type: ${formData.hairType}
Main Concern: ${formData.concern}
My Question/Note: ${formData.message}`;

    window.open(getWhatsAppLink(text), "_blank");
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] flex flex-col selection:bg-[#d8e8dc] selection:text-[#173a28]">
      <PendantNavbar />

      <main className="flex-1">
        {/* Contact Header */}
        <section className="relative pt-4 pb-14 sm:pt-6 sm:pb-16 border-b border-[#ece6d8]/80 text-center overflow-hidden">
          <div 
            className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-[#f2e9cb]/30 rounded-full blur-3xl -z-10"
            aria-hidden="true" 
          />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] mb-3">
              We&apos;re Here For Your Crown
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#143725] tracking-tight mb-4">
              Let&apos;s Talk About Your Hair
            </h1>

            <p className="text-sm sm:text-base text-[#4a584c] max-w-xl mx-auto leading-relaxed">
              Have a question about which product fits your curl porosity, want tips for your wash day, or looking to stock our formulations in your salon? We&apos;re always happy to connect.
            </p>
          </div>
        </section>

        {/* 3 Quick Contact Cards */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* WhatsApp */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#e6dfd1] shadow-2xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#e6f8ee] flex items-center justify-center text-[#25D366] mb-4">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#143725] mb-1">WhatsApp Direct</h3>
                <p className="text-xs text-[#556658] leading-relaxed mb-4">
                  Fastest response. Chat directly with our routine team for recommendations and order fulfillment.
                </p>
              </div>
              <a
                href={SITE_CONFIG.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#163826] hover:text-[#0c2417] inline-flex items-center gap-1.5"
              >
                <span>Chat on WhatsApp →</span>
              </a>
            </div>

            {/* Email Support */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#e6dfd1] shadow-2xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#eaf3ec] flex items-center justify-center text-[#143725] mb-4">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#143725] mb-1">Email Care Team</h3>
                <p className="text-xs text-[#556658] leading-relaxed mb-4">
                  For formal inquiries, order tracking assistance, or detailed hair stories.
                </p>
              </div>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-xs font-semibold text-[#163826] hover:text-[#0c2417] inline-flex items-center gap-1.5"
              >
                <span>{SITE_CONFIG.email} →</span>
              </a>
            </div>

            {/* Retail & Salon Partnerships */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#e6dfd1] shadow-2xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#eaf3ec] flex items-center justify-center text-[#143725] mb-4">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.25A2.25 2.25 0 010 18.75V8.25A2.25 2.25 0 012.25 6h19.5A2.25 2.25 0 0124 8.25v10.5A2.25 2.25 0 0121.75 21h-8.25z" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#143725] mb-1">Retail &amp; Salons</h3>
                <p className="text-xs text-[#556658] leading-relaxed mb-4">
                  Interested in stocking ABD Naturals in your beauty salon, boutique, or apothecary?
                </p>
              </div>
              <a
                href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent("Retail & Salon Partnership Inquiry")}`}
                className="text-xs font-semibold text-[#163826] hover:text-[#0c2417] inline-flex items-center gap-1.5"
              >
                <span>{SITE_CONFIG.email} →</span>
              </a>
            </div>

          </div>
        </section>

        {/* Interactive Consultation Form */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#e6dfd1] shadow-xs">
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#3e5241] block mb-1">
                One-Click WhatsApp Consultation
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#143725]">
                Tell Us About Your Hair
              </h2>
              <p className="text-xs sm:text-sm text-[#556658] mt-1">
                Fill this out and click submit—it will open WhatsApp with your customized note ready to send!
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#143725] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Amina"
                    className="w-full text-xs sm:text-sm px-4 py-3 rounded-xl border border-[#ded7c8] bg-[#FAF7F0] focus:outline-none focus:border-[#143725]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#143725] mb-1.5">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +234..."
                    className="w-full text-xs sm:text-sm px-4 py-3 rounded-xl border border-[#ded7c8] bg-[#FAF7F0] focus:outline-none focus:border-[#143725]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#143725] mb-1.5">
                    Hair Texture / Pattern
                  </label>
                  <select
                    value={formData.hairType}
                    onChange={(e) => setFormData({ ...formData, hairType: e.target.value })}
                    className="w-full text-xs sm:text-sm px-4 py-3 rounded-xl border border-[#ded7c8] bg-[#FAF7F0] focus:outline-none focus:border-[#143725]"
                  >
                    <option value="4C Dense Coils">4C Dense Coils</option>
                    <option value="4B Coily Texture">4B Coily Texture</option>
                    <option value="4A Soft Curls">4A Soft Curls</option>
                    <option value="Type 3 Curls">Type 3 Curls</option>
                    <option value="Transitioning / Not Sure">Transitioning / Not Sure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#143725] mb-1.5">
                    Main Hair Goal or Concern
                  </label>
                  <select
                    value={formData.concern}
                    onChange={(e) => setFormData({ ...formData, concern: e.target.value })}
                    className="w-full text-xs sm:text-sm px-4 py-3 rounded-xl border border-[#ded7c8] bg-[#FAF7F0] focus:outline-none focus:border-[#143725]"
                  >
                    <option value="Moisture Retention & Dryness">Moisture Retention &amp; Dryness</option>
                    <option value="Shedding & Breakage Prevention">Shedding &amp; Breakage Prevention</option>
                    <option value="Scalp Dryness & Itch Relief">Scalp Dryness &amp; Itch Relief</option>
                    <option value="Wash Day Routine Optimization">Wash Day Routine Optimization</option>
                    <option value="General Healthy Hair Growth">General Healthy Hair Growth</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#143725] mb-1.5">
                  Any specific question or details?
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us what you are currently using, your porosity if known, or what you'd like to improve..."
                  className="w-full text-xs sm:text-sm px-4 py-3 rounded-xl border border-[#ded7c8] bg-[#FAF7F0] focus:outline-none focus:border-[#143725]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-[#163826] hover:bg-[#102b1d] text-white font-semibold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current text-[#25D366]" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                <span>Send via WhatsApp Concierge</span>
              </button>

              {submitted && (
                <p className="text-center text-xs text-[#204932] font-semibold mt-2">
                  Opening WhatsApp with your routine request!
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

