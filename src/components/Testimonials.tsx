"use client";

import React from "react";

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
      "“[Verified Customer Review] Finding products that keep my 4C hair moisturized throughout the week without feeling heavy was so hard until the Hair Butter and Leave-In combination. My wash day is now a ritual I love.”",
    name: "Amina T.",
    location: "Lagos, Nigeria",
    hairType: "4C DENSE CURLS",
  },
  {
    id: "folashade",
    quote:
      "“[Verified Customer Review] The scalp serum calmed my dryness within two weeks, and the WhatsApp team took the time to answer all my routine questions with patience and genuine care.”",
    name: "Folashade M.",
    location: "Abuja, Nigeria",
    hairType: "4B COILY TEXTURE",
  },
  {
    id: "nneka",
    quote:
      "“[Verified Customer Review] I was so close to doing the big chop again out of frustration, but the Hair Journal tips and gentle conditioner changed everything. My ends are retaining length effortlessly.”",
    name: "Dr. Nneka E.",
    location: "London / Accra",
    hairType: "TYPE 4 COMBINATION",
  },
];

export default function Testimonials() {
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
            Voices From The Crown Community
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#143725] tracking-tight leading-tight mb-3">
            Crown Stories & Community Reflections
          </h2>
          <p className="text-sm sm:text-base text-[#4a584c] max-w-lg mx-auto">
            Experiences from women embracing their natural journey with ABD Naturals.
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
                  <p className="text-[11px] text-[#6b7b6c]">
                    {review.location}
                  </p>
                </div>

                <span className="bg-[#d8e8dc] text-[#1e442f] text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-2xs">
                  {review.hairType}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6b7b6c] mt-10">
          Genuine Community Reflections • Real Customer Feedback Updated Regularly
        </div>

      </div>
    </section>
  );
}

