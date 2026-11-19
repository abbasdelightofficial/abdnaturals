"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, getWhatsAppLink } from "@/lib/constants";

export default function Footer() {
  const whatsappConsultUrl = getWhatsAppLink(
    "Hello ABD Naturals, I would like to get a personalized routine consultation for my hair type and moisture balance."
  );

  return (
    <footer className="w-full">
      {/* 1. Personalized Routine Consultation CTA Section */}
      <section className="relative bg-[#143725] text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden text-center">
        {/* Subtle radial ambient glow */}
        <div 
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#1d4d35]/50 rounded-full blur-3xl -z-10"
          aria-hidden="true" 
        />

        <div className="max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Top Chat Icon Badge */}
          <div className="w-10 h-10 rounded-lg bg-[#1f4e36] border border-[#2b6547] flex items-center justify-center text-[#fed485] mb-4 shadow-sm">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
            </svg>
          </div>

          {/* Eyebrow */}
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#fed485] mb-3">
            Personalized Routine Consultation
          </div>

          {/* Headline */}
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15] mb-5">
            Your Hair Journey <span className="block sm:inline">Starts Here.</span>
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#cbe0d2] leading-relaxed max-w-xl mx-auto font-normal mb-8">
            Have questions about your hair type, moisture balance, or which products to start with? Let&apos;s help you find the right care for your crown.
          </p>

          {/* WhatsApp CTA Button */}
          <a
            href={whatsappConsultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#fed485] hover:bg-[#ffe09e] text-[#143725] text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            <svg className="w-4 h-4 fill-current text-[#143725]" viewBox="0 0 24 24">
              <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
            </svg>
            <span>Chat With Us on WhatsApp</span>
          </a>

          {/* Sub-cta trust note */}
          <p className="text-xs text-[#9bb8a3] mt-4 font-normal">
            Typical reply within minutes • Personalized routine advice • Secure orders
          </p>

        </div>
      </section>

      {/* 2. Main Botanical Footer */}
      <div className="bg-[#0b2114] text-[#a2b8a7] pt-16 pb-12 border-t border-[#183e29]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Footer Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8 pb-14 border-b border-[#163a26]">
            
            {/* Column 1: Brand & Tagline (spans 2 cols on desktop) */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-8 h-8 flex-shrink-0">
                  <Image
                    src="/images/abdlogo-removebg-preview.png"
                    alt="ABD Naturals"
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="font-serif text-lg font-bold tracking-wider text-white">
                  ABD NATURALS
                </span>
              </div>

              <p className="font-serif italic text-sm text-[#fed485] font-normal mb-3">
                Rooted in Nature. Made With Purpose.
              </p>

              <p className="text-xs text-[#8da894] leading-relaxed max-w-sm mb-6">
                Empowering women to celebrate, nourish, and retain their natural hair through purposeful formulations and authentic care education.
              </p>

              {/* Social / Contact Icons */}
              <div className="flex items-center gap-3">
                {/* Instagram */}
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-[#133221] hover:bg-[#1a422c] border border-[#204932] flex items-center justify-center text-[#fed485] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>

                {/* WhatsApp */}
                <a
                  href={SITE_CONFIG.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-8 h-8 rounded-full bg-[#133221] hover:bg-[#1a422c] border border-[#204932] flex items-center justify-center text-[#fed485] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  aria-label="Email Us"
                  className="w-8 h-8 rounded-full bg-[#133221] hover:bg-[#1a422c] border border-[#204932] flex items-center justify-center text-[#fed485] transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: EXPLORE */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">
                Explore
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <Link href="/shop" className="hover:text-white transition-colors">
                    Shop All
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-white transition-colors">
                    Hair Butter
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-white transition-colors">
                    Shampoos
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-white transition-colors">
                    Conditioners
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-white transition-colors">
                    Scalp Serums
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: LEARNING */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">
                Learning
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <Link href="/journal" className="hover:text-white transition-colors">
                    Hair Journal
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="hover:text-white transition-colors">
                    Moisture Retention
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="hover:text-white transition-colors">
                    Scalp Health
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="hover:text-white transition-colors">
                    Regimen Guide
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: CONNECT */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">
                Connect
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <a href={SITE_CONFIG.whatsappBaseUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    WhatsApp Direct
                  </a>
                </li>
                <li>
                  <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    Instagram {SITE_CONFIG.instagramHandle}
                  </a>
                </li>
                <li>
                  <a href={SITE_CONFIG.whatsappBaseUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    1-on-1 Consultation
                  </a>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Retail Partners
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 5: LEGAL & ORIGIN */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">
                Legal &amp; Origin
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    Botanical Sourcing
                  </Link>
                </li>
                <li>
                  <Link href="/shipping" className="hover:text-white transition-colors">
                    Shipping &amp; Returns
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Copyright & Badges Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7e9984]">
            <p>
              &copy; 2025 ABD Naturals (An ABD Group Venture). All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-5 sm:gap-6 text-xs text-[#9bb8a3]">
              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-[#fed485]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
                </svg>
                Pure Botanicals
              </span>

              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-[#fed485]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Clean Formulations
              </span>

              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-[#fed485]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
                </svg>
                Made with Purpose
              </span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

