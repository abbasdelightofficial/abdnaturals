"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { COMBOS, PRODUCTS, formatNaira } from "@/lib/products";
import { useCart } from "@/components/CartContext";
import { getWhatsAppLink } from "@/lib/constants";

interface RecommendationCard {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  image: string;
  isCombo?: boolean;
}

interface ChatMessage {
  id: string;
  sender: "helper" | "user";
  text: string;
  recommendations?: RecommendationCard[];
}

const QUICK_TOPICS = [
  "Hair breakage",
  "Dry hair",
  "Dandruff / itchy scalp",
  "Edges not growing",
  "Wash day combo",
  "Product prices",
];

function getProductRec(id: string): RecommendationCard | null {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return null;
  return {
    id: product.id,
    title: product.title,
    subtitle: product.size,
    price: product.priceNumber,
    image: product.image,
  };
}

function getComboRec(id: string): RecommendationCard | null {
  const combo = COMBOS.find((c) => c.id === id);
  if (!combo) return null;
  return {
    id: combo.id,
    title: combo.title,
    subtitle: combo.includes.join(" + "),
    price: combo.priceNumber,
    image: combo.images[0],
    isCombo: true,
  };
}

function buildHelperReply(input: string): Omit<ChatMessage, "id" | "sender"> {
  const q = input.toLowerCase();

  if (
    q.includes("edge") ||
    q.includes("hairline") ||
    q.includes("thin") ||
    q.includes("front hair")
  ) {
    const recs = [
      getProductRec("hair-mist"),
      getProductRec("herbal-serum"),
    ].filter(Boolean) as RecommendationCard[];
    return {
      text: "To help your edges grow back healthy:\n\nPractical steps:\n• Avoid tight hairstyles, tight braids, or heavy ponytails that pull on your hairline.\n• Keep your edges hydrated and gently massage your scalp with oil 3 times a week to encourage healthy growth.\n\nRecommended products:",
      recommendations: recs,
    };
  }

  if (
    q.includes("break") ||
    q.includes("shed") ||
    q.includes("weak") ||
    q.includes("split") ||
    q.includes("grow")
  ) {
    const recs = [
      getProductRec("leave-in-conditioner"),
      getProductRec("whipped-butter"),
      getProductRec("herbal-serum"),
    ].filter(Boolean) as RecommendationCard[];
    return {
      text: "To reduce hair breakage and keep your length:\n\nPractical steps:\n• Moisturize your hair regularly so it does not get dry and brittle.\n• Never comb dry hair. Soften it first with a conditioner, detangle gently in small sections from the ends up, then seal in moisture with hair butter or oil.\n\nRecommended products:",
      recommendations: recs,
    };
  }

  if (
    q.includes("dandruff") ||
    q.includes("flake") ||
    q.includes("itch") ||
    q.includes("scalp")
  ) {
    const recs = [
      getComboRec("combo-anti-dandruff"),
      getComboRec("combo-wash-day"),
      getProductRec("anti-dandruff-shampoo"),
    ].filter(Boolean) as RecommendationCard[];
    return {
      text: "For dandruff or an itchy, flaky scalp:\n\nPractical steps:\n• Wash your hair and scalp regularly (every 1 to 2 weeks) so sweat, dirt, and product buildup do not sit on your scalp.\n• Gently massage shampoo into your scalp with your fingertips instead of scratching with your nails, and rinse very well.\n\nRecommended sets and products:",
      recommendations: recs,
    };
  }

  if (
    q.includes("dry") ||
    q.includes("moistur") ||
    q.includes("soft") ||
    q.includes("brittle") ||
    q.includes("mist") ||
    q.includes("spray")
  ) {
    const recs = [
      getComboRec("combo-moisturizing"),
      getProductRec("hair-mist"),
      getProductRec("whipped-butter"),
    ].filter(Boolean) as RecommendationCard[];
    return {
      text: "To keep dry curls soft for days:\n\nPractical steps:\n• Moisturize in layers instead of putting oil on dry hair. Spray Hair Mist first, smooth in Leave In Conditioner, then seal with Hair Serum or Hair Butter.\n• Sleep with a satin bonnet or pillowcase so your hair does not lose moisture overnight.\n\nRecommended sets and products:",
      recommendations: recs,
    };
  }

  if (
    q.includes("wash") ||
    q.includes("shampoo") ||
    q.includes("conditioner") ||
    q.includes("detangle") ||
    q.includes("comb")
  ) {
    const recs = [getComboRec("combo-wash-day")].filter(
      Boolean
    ) as RecommendationCard[];
    return {
      text: "For a smooth, stress free wash day:\n\nPractical steps:\n• Divide your hair into 4 sections before washing so it does not tangle.\n• Focus shampoo on your scalp, apply conditioner to your strands, and detangle gently from the ends up while conditioner is in your hair.\n\nRecommended combo:",
      recommendations: recs,
    };
  }

  if (
    q.includes("style") ||
    q.includes("styling") ||
    q.includes("gel") ||
    q.includes("curl") ||
    q.includes("braid") ||
    q.includes("twist")
  ) {
    const recs = [
      getProductRec("styling-gel"),
      getProductRec("herbal-serum"),
    ].filter(Boolean) as RecommendationCard[];
    return {
      text: "For neat, lasting styles without damaging your hair:\n\nPractical steps:\n• Always moisturize your hair before applying styling gel, and avoid pulling braids, twists, or sleek styles too tight.\n• Lightly oil your scalp while wearing protective styles so it stays comfortable.\n\nRecommended products:",
      recommendations: recs,
    };
  }

  if (q.includes("food")) {
    const recs = [
      getProductRec("hair-food"),
      getProductRec("leave-in-conditioner"),
    ].filter(Boolean) as RecommendationCard[];
    return {
      text: "For daily nourishment and softness:\n\nPractical steps:\n• Apply a small amount of Hair Food onto damp hair and ends after moisturizing so your strands stay soft without heavy buildup.\n\nRecommended products:",
      recommendations: recs,
    };
  }

  if (q.includes("combo") || q.includes("set") || q.includes("bundle")) {
    const recs = COMBOS.map((c) => getComboRec(c.id)).filter(
      Boolean
    ) as RecommendationCard[];
    return {
      text: "We have 3 ready made combos designed for common hair goals. Pick the set that matches your routine and add it straight to your bag:",
      recommendations: recs,
    };
  }

  if (
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("how much") ||
    q.includes("naira")
  ) {
    const list = PRODUCTS.map((p) => `• ${p.title}: ${p.pricing}`).join("\n");
    const comboList = COMBOS.map((c) => `• ${c.title}: ${c.pricing}`).join(
      "\n"
    );
    return {
      text: `Here are all our current prices:\n\nSingle Products:\n${list}\n\nCombos:\n${comboList}`,
    };
  }

  if (
    q.includes("order") ||
    q.includes("buy") ||
    q.includes("deliver") ||
    q.includes("ship") ||
    q.includes("pay")
  ) {
    return {
      text: "Ordering is super simple! Add any products or combos to your Shopping Bag, open the bag, and tap Complete Order on WhatsApp. We will confirm delivery fee and payment details with you right away.",
    };
  }

  return {
    text: "I can help you with hair breakage, dry hair, dandruff, growing your edges, wash day routines, combos, or prices. Tap one of the topics below or chat directly with our team on WhatsApp!",
  };
}

export default function HairHelper() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [addedId, setAddedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "helper",
      text: "Hi! I am the ABD Hair Helper. Ask me about your hair, our products, combos, or prices, or tap a topic below.",
    },
  ]);

  const { addItem, openBag } = useCart();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendQuestion = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };
    const reply = buildHelperReply(trimmed);
    const helperMsg: ChatMessage = {
      id: `helper-${Date.now() + 1}`,
      sender: "helper",
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, helperMsg]);
    setInput("");
  };

  const handleAddRecommendation = (rec: RecommendationCard) => {
    addItem(rec);
    setAddedId(rec.id);
    setTimeout(() => {
      setAddedId((current) => (current === rec.id ? null : current));
    }, 1500);
  };

  const whatsappDirect = getWhatsAppLink(
    "Hello ABD Naturals! I have a question about my hair routine and products."
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="ABD Hair Helper"
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[370px] max-h-[540px] bg-[#FAF7F0] rounded-3xl border border-[#dcd2be] shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#143725] text-white px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#1f4d35] border border-[#2f684a] flex items-center justify-center text-[#fed485]">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-serif text-sm font-bold text-white leading-tight">
                  ABD Hair Helper
                </h3>
                <p className="text-[11px] text-[#b8d3c2]">
                  Instant product &amp; routine guide
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Hair Helper"
              className="w-8 h-8 rounded-full bg-[#1f4d35] hover:bg-[#295f43] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-[240px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    msg.sender === "user"
                      ? "bg-[#163826] text-white rounded-br-sm"
                      : "bg-white text-[#2f3d32] border border-[#e6dfd1] rounded-bl-sm shadow-2xs"
                  }`}
                >
                  {msg.text}
                </div>

                {/* Inline product/combo recommendation cards */}
                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="mt-2 w-[90%] space-y-2">
                    {msg.recommendations.map((rec) => {
                      const justAdded = addedId === rec.id;
                      return (
                        <div
                          key={rec.id}
                          className="bg-white rounded-xl p-2.5 border border-[#e3dac7] flex items-center justify-between gap-2.5 shadow-2xs"
                        >
                          <div className="min-w-0">
                            <div className="font-serif text-xs font-bold text-[#143725] truncate">
                              {rec.title}
                            </div>
                            <div className="text-[11px] font-semibold text-[#617462]">
                              {formatNaira(rec.price)}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleAddRecommendation(rec)}
                            className={`text-[11px] font-semibold px-3 py-1.5 rounded-full transition-colors cursor-pointer flex-shrink-0 ${
                              justAdded
                                ? "bg-[#d7e9db] text-[#143725]"
                                : "bg-[#163826] hover:bg-[#102b1d] text-white"
                            }`}
                          >
                            {justAdded ? "Added ✓" : "+ Add"}
                          </button>
                        </div>
                      );
                    })}
                    <div className="flex items-center gap-3 pt-0.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          openBag();
                        }}
                        className="font-semibold text-[#163826] hover:underline cursor-pointer"
                      >
                        View Bag
                      </button>
                      <span className="text-[#c5bcaa]">•</span>
                      <Link
                        href="/shop"
                        onClick={() => setIsOpen(false)}
                        className="font-semibold text-[#617462] hover:text-[#143725]"
                      >
                        Open Shop
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Topic Pills */}
          <div className="px-4 py-2 border-t border-[#ece5d5] bg-[#f6f1e6] flex flex-wrap gap-1.5">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => sendQuestion(topic)}
                className="text-[11px] font-medium bg-white hover:bg-[#163826] text-[#143725] hover:text-white border border-[#dfd8c7] px-2.5 py-1 rounded-full transition-colors cursor-pointer"
              >
                {topic}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="p-3 bg-white border-t border-[#e8e1d1] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about hair, combos, prices..."
              className="flex-1 bg-[#FAF7F0] border border-[#e3dac7] rounded-full px-3.5 py-2 text-xs text-[#143725] placeholder:text-[#7c8c7e] focus:outline-none focus:border-[#163826]"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="w-8 h-8 rounded-full bg-[#163826] hover:bg-[#102b1d] text-[#fed485] flex items-center justify-center flex-shrink-0 transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                />
              </svg>
            </button>
          </form>

          {/* WhatsApp Human Fallback */}
          <div className="px-4 py-2 bg-[#f3ede0] border-t border-[#e8e1d1] text-center">
            <a
              href={whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-semibold text-[#163826] hover:underline"
            >
              Want to talk to a real person? Chat on WhatsApp →
            </a>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close Hair Helper" : "Open Hair Helper"}
        className="inline-flex items-center gap-2.5 bg-[#163826] hover:bg-[#102b1d] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl border border-[#2a5940] transition-all cursor-pointer"
      >
        <span className="w-6 h-6 rounded-full bg-[#fed485] text-[#143725] flex items-center justify-center">
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
            />
          </svg>
        </span>
        <span className="text-xs font-bold tracking-wide">Hair Helper</span>
      </button>
    </div>
  );
}

