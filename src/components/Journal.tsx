"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { JOURNAL_ARTICLES } from "@/lib/journal";

export default function Journal() {
  const featuredArticles = JOURNAL_ARTICLES.slice(0, 3);

  return (
    <section className="relative bg-[#FAF7F0] py-16 sm:py-24 border-t border-[#ede7d8]/60 overflow-hidden">
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#f0f5eb]/40 rounded-full blur-3xl -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] mb-2">
              Mindful Care &amp; Science
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#143725] tracking-tight leading-tight mb-2">
              The Hair Journal
            </h2>
            <p className="text-sm sm:text-base text-[#4a584c] max-w-xl">
              Practical guides and mindful rituals for your natural hair journey.
            </p>
          </div>

          <Link
            href="/journal"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#143725] hover:text-[#0c2417] transition-colors group flex-shrink-0"
          >
            <span>Explore All Articles</span>
            <svg
              className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </Link>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {featuredArticles.map((article) => (
            <article
              key={article.id}
              className="bg-[#fbf9f4] rounded-2xl p-4 sm:p-5 border border-[#e8e2d4] shadow-2xs hover:shadow-md hover:border-[#d4caba] transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Thumbnail Image Container */}
                <Link
                  href={`/journal/${article.id}`}
                  className="block relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-4 bg-[#f3eee2] border border-[#ebe4d6]"
                >
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-600"
                  />
                </Link>

                {/* Meta Row: Category & Read Time */}
                <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-2">
                  <span className="text-[#556956]">{article.category}</span>
                  <span className="text-[#758476] font-medium lowercase tracking-normal">
                    {article.readTime}
                  </span>
                </div>

                {/* Article Title */}
                <h3 className="font-serif text-base sm:text-[18px] font-bold text-[#143725] leading-snug mb-2.5 group-hover:text-[#0b2416] transition-colors">
                  <Link href={`/journal/${article.id}`}>{article.title}</Link>
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-[13px] text-[#526154] leading-relaxed mb-5">
                  {article.summary}
                </p>
              </div>

              {/* Bottom Action Link */}
              <div className="pt-3 border-t border-[#f0ebd9]">
                <Link
                  href={`/journal/${article.id}`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#163826] group-hover:text-[#0c2417] transition-colors"
                >
                  <span>Read Article</span>
                  <svg
                    className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform"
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
