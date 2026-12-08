"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import { JOURNAL_ARTICLES } from "@/lib/journal";
import { getWhatsAppLink } from "@/lib/constants";

export default function JournalPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filtered =
    selectedFilter === "all"
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((post) => post.categoryFilter === selectedFilter);

  return (
    <div className="flex-1 bg-[#FAF7F0] flex flex-col">
      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-4 pb-14 sm:pt-6 sm:pb-16 border-b border-[#ece6d8]/80 overflow-hidden text-center">
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-[#f0f5eb]/40 rounded-full blur-3xl -z-10"
            aria-hidden="true"
          />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] mb-3">
              Mindful Care &amp; Science
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#143725] tracking-tight mb-4">
              The Hair Journal: Real Tips For Real Curls
            </h1>

            <p className="text-sm sm:text-base text-[#4a584c] max-w-xl mx-auto leading-relaxed">
              No gatekeeping, no confusing chemical jargon. Just straightforward, practical hair guides created to help your natural coils thrive with confidence.
            </p>
          </div>
        </section>

        {/* Filter Categories */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {[
              { id: "all", label: "All Guides" },
              { id: "moisture", label: "Moisture & Retention" },
              { id: "scalp", label: "Scalp Wellness" },
              { id: "regimen", label: "Regimen & Wash Day" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedFilter(tab.id)}
                className={`text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 rounded-full transition-all cursor-pointer ${
                  selectedFilter === tab.id
                    ? "bg-[#163826] text-white shadow-xs"
                    : "bg-white text-[#4a584c] border border-[#e4ded0] hover:border-[#163826]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* Articles Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filtered.map((post) => (
              <article
                key={post.id}
                className="bg-[#fbf9f4] rounded-2xl p-4 sm:p-5 border border-[#e8e2d4] shadow-2xs hover:shadow-md hover:border-[#d4caba] transition-all flex flex-col justify-between group"
              >
                <div>
                  <Link
                    href={`/journal/${post.id}`}
                    className="block relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-4 bg-[#f3eee2] border border-[#ebe4d6]"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-600"
                    />
                  </Link>

                  <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-2">
                    <span className="text-[#556956]">{post.category}</span>
                    <span className="text-[#758476] font-medium lowercase tracking-normal">
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="font-serif text-base sm:text-lg font-bold text-[#143725] leading-snug mb-2.5 group-hover:text-[#0b2416] transition-colors">
                    <Link href={`/journal/${post.id}`}>{post.title}</Link>
                  </h2>

                  <p className="text-xs sm:text-[13px] text-[#526154] leading-relaxed mb-5">
                    {post.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#f0ebd9] flex items-center justify-between gap-3">
                  <Link
                    href={`/journal/${post.id}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#163826] group-hover:text-[#0c2417] transition-colors"
                  >
                    <span>Read Guide</span>
                    <svg
                      className="w-3.5 h-3.5"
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

                  <a
                    href={getWhatsAppLink(
                      `Hello ABD Naturals, I was reading your Hair Journal article "${post.title}" and would love to ask a question about my hair.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-medium text-[#526154] hover:text-[#163826] transition-colors"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
