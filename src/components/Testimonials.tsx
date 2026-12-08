"use client";

import React, { useState } from "react";
import { COMBOS, PRODUCTS } from "@/lib/products";
import { getWhatsAppLink } from "@/lib/constants";

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location: string;
  hairType: string;
}

const testimonials: Testimonial[] = [
  {
    id: "amina",
    quote:
      "“Finding products that keep my 4C hair soft all week without feeling heavy used to be so hard until I tried the Hair Butter and Leave In Conditioner. Now I actually enjoy wash day.”",
    name: "Amina T.",
    location: "Lagos, Nigeria",
    hairType: "4C CURLS",
  },
  {
    id: "folashade",
    quote:
      "“The hair serum stopped my dry scalp in just two weeks, and the WhatsApp team took time to answer all my questions with so much patience and care.”",
    name: "Folashade M.",
    location: "Abuja, Nigeria",
    hairType: "4B COILS",
  },
  {
    id: "nneka",
    quote:
      "“I almost cut my hair out of frustration, but the Hair Journal tips and gentle conditioner changed everything. My ends stay soft and my hair is growing longer.”",
    name: "Dr. Nneka E.",
    location: "London / Accra",
    hairType: "TYPE 4 HAIR",
  },
];

const REVIEW_PRODUCT_OPTIONS = [
  ...COMBOS.map((c) => c.title),
  ...PRODUCTS.map((p) => p.title),
];

export default function Testimonials() {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [productUsed, setProductUsed] = useState(REVIEW_PRODUCT_OPTIONS[0]);
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitReview = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const reviewText = [
      "Hello ABD Naturals! Here is my customer review:",
      "",
      `Name: ${name.trim()}`,
      location.trim() ? `Location: ${location.trim()}` : null,
      `Product Used: ${productUsed}`,
      `Rating: ${rating} out of 5 stars`,
      `Review: "${message.trim()}"`,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = getWhatsAppLink(reviewText);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setName("");
    setLocation("");
    setMessage("");
    setRating(5);
  };

  return (
    <section className="relative bg-[#FAF7F0] py-16 sm:py-24 border-t border-[#ede7d8]/60 overflow-hidden">
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f2ede0]/40 rounded-full blur-3xl -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#3e5241] mb-2">
            Customer Reviews
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#143725] tracking-tight leading-tight mb-3">
            Real Stories From Happy Customers
          </h2>
          <p className="text-sm sm:text-base text-[#4a584c] max-w-lg mx-auto">
            Hear from people caring for their natural hair with ABD Naturals.
          </p>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((review) => (
            <div
              key={review.id}
              className="bg-[#fcfaf4] rounded-2xl p-6 sm:p-7 border border-[#ebe4d6] shadow-2xs hover:shadow-md hover:border-[#dcd4c4] transition-all flex flex-col justify-between"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-[#b8933b] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-[13px] text-[#3e4f42] italic leading-relaxed mb-6 font-normal">
                  {review.quote}
                </p>
              </div>

              {/* Author & Texture Badge Footer */}
              <div className="flex items-center justify-between gap-2 pt-4 border-t border-[#f0ebd9]">
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#143725]">
                    {review.name}
                  </h4>
                  <p className="text-[11px] text-[#6b7b6c]">{review.location}</p>
                </div>

                <span className="bg-[#d8e8dc] text-[#1e442f] text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-2xs">
                  {review.hairType}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Leave a Review Callout & Expandable Form */}
        <div className="mt-12 max-w-2xl mx-auto">
          {!showForm ? (
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#e6dfd1] text-center shadow-2xs">
              <h3 className="font-serif text-xl font-bold text-[#143725] mb-1.5">
                Tried ABD Naturals?
              </h3>
              <p className="text-xs sm:text-sm text-[#556658] mb-5">
                We would love to hear how our products worked for your hair.
              </p>
              <button
                type="button"
                onClick={() => {
                  setShowForm(true);
                  setSubmitted(false);
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#163826] hover:bg-[#102b1d] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full shadow-xs transition-all cursor-pointer"
              >
                <span>Leave a Review</span>
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e6dfd1] shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#143725]">
                    Share Your Experience
                  </h3>
                  <p className="text-xs text-[#556658] mt-0.5">
                    Your review is sent straight to our team for approval.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-xs font-semibold text-[#6b7b6c] hover:text-[#143725] cursor-pointer"
                >
                  Close
                </button>
              </div>

              {submitted ? (
                <div className="bg-[#eef6f0] border border-[#cde3d2] rounded-xl p-5 text-center">
                  <p className="font-serif text-base font-bold text-[#143725] mb-1">
                    Thank you for sharing your story!
                  </p>
                  <p className="text-xs text-[#4a584c]">
                    Your review opened in WhatsApp so you can send it straight to our team.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  {/* Star Rating */}
                  <div>
                    <label className="block text-xs font-semibold text-[#143725] mb-1.5">
                      Your Rating
                    </label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          aria-label={`Rate ${star} out of 5 stars`}
                          className="p-0.5 cursor-pointer"
                        >
                          <svg
                            className={`w-6 h-6 transition-colors ${
                              star <= rating
                                ? "text-[#b8933b] fill-current"
                                : "text-[#d9d2c3] fill-current"
                            }`}
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="review-name"
                        className="block text-xs font-semibold text-[#143725] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="review-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Zainab A."
                        className="w-full bg-[#FAF7F0] border border-[#e3dac7] rounded-xl px-3.5 py-2.5 text-xs text-[#143725] focus:outline-none focus:border-[#163826]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="review-location"
                        className="block text-xs font-semibold text-[#143725] mb-1.5"
                      >
                        City (Optional)
                      </label>
                      <input
                        id="review-location"
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Lagos"
                        className="w-full bg-[#FAF7F0] border border-[#e3dac7] rounded-xl px-3.5 py-2.5 text-xs text-[#143725] focus:outline-none focus:border-[#163826]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="review-product"
                      className="block text-xs font-semibold text-[#143725] mb-1.5"
                    >
                      Product or Combo Used
                    </label>
                    <select
                      id="review-product"
                      value={productUsed}
                      onChange={(e) => setProductUsed(e.target.value)}
                      className="w-full bg-[#FAF7F0] border border-[#e3dac7] rounded-xl px-3.5 py-2.5 text-xs text-[#143725] focus:outline-none focus:border-[#163826]"
                    >
                      {REVIEW_PRODUCT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="review-message"
                      className="block text-xs font-semibold text-[#143725] mb-1.5"
                    >
                      Your Review *
                    </label>
                    <textarea
                      id="review-message"
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us how your hair felt after using it..."
                      className="w-full bg-[#FAF7F0] border border-[#e3dac7] rounded-xl px-3.5 py-2.5 text-xs text-[#143725] focus:outline-none focus:border-[#163826] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#163826] hover:bg-[#102b1d] text-white text-xs sm:text-sm font-semibold py-3 px-5 rounded-xl shadow-xs transition-all cursor-pointer"
                  >
                    Send Review on WhatsApp
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Bottom Note */}
        <div className="text-center text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6b7b6c] mt-10">
          Real Customer Feedback • Updated Regularly
        </div>
      </div>
    </section>
  );
}
