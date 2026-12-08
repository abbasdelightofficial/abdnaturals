import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { JOURNAL_ARTICLES } from "@/lib/journal";
import { PRODUCTS } from "@/lib/products";
import { getWhatsAppLink } from "@/lib/constants";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((article) => ({
    slug: article.id,
  }));
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((item) => item.id === slug);

  if (!article) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter((product) =>
    article.recommendedProductIds.includes(product.id)
  );

  return (
    <div className="flex-1 bg-[#FAF7F0] flex flex-col">
      <main className="flex-1 pt-4 pb-16 sm:pt-6 sm:pb-24">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Link */}
          <div className="mb-6">
            <Link
              href="/journal"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3e5241] hover:text-[#143725] transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Back to The Hair Journal</span>
            </Link>
          </div>

          {/* Meta & Title */}
          <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-[#556956] mb-3">
            <span>{article.category}</span>
            <span aria-hidden="true">•</span>
            <span className="lowercase font-medium text-[#758476]">
              {article.readTime}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#143725] tracking-tight leading-[1.15] mb-4">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-[#4a584c] leading-relaxed mb-8">
            {article.summary}
          </p>

          {/* Featured Image */}
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#f3eee2] border border-[#e5decb] shadow-sm mb-10">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover object-center"
              priority
            />
          </div>

          {/* Article Body */}
          <div className="space-y-8 text-sm sm:text-base text-[#3d4d3f] leading-relaxed">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#143725] mb-2.5">
                  {section.heading}
                </h2>
                <p>{section.body}</p>
              </section>
            ))}
          </div>

          {/* Quick Takeaways */}
          <div className="mt-10 bg-white rounded-2xl p-6 sm:p-7 border border-[#e6dfd1] shadow-2xs">
            <h3 className="font-serif text-lg font-bold text-[#143725] mb-3">
              Key Routine Takeaways
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#4a584c]">
              {article.takeaways.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5">
                  <span className="text-[#163826] font-bold" aria-hidden="true">
                    ✓
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommended Official Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-12 pt-10 border-t border-[#e8e2d4]">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#3e5241]">
                    Recommended For This Guide
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#143725]">
                    Shop the Formulas
                  </h3>
                </div>
                <Link
                  href="/shop"
                  className="text-xs font-semibold text-[#163826] hover:underline"
                >
                  View All 5 →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {relatedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl p-4 border border-[#e6dfd1] flex items-center gap-4"
                  >
                    <Link
                      href={`/shop#${product.id}`}
                      className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#f6eee2] border border-[#ebe1cf] flex-shrink-0"
                    >
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#617462]">
                        {product.size}
                      </div>
                      <h4 className="font-serif text-sm sm:text-base font-bold text-[#143725] truncate">
                        <Link href={`/shop#${product.id}`}>{product.title}</Link>
                      </h4>
                      <a
                        href={getWhatsAppLink(
                          `Hello ABD Naturals, I read "${article.title}" and would like to order ${product.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-1.5 text-xs font-semibold text-[#163826] hover:underline"
                      >
                        Order on WhatsApp →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
}

