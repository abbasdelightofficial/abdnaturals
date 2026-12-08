"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/CartContext";
import { formatNaira } from "@/lib/products";
import { getWhatsAppLink } from "@/lib/constants";

export default function ShoppingBagDrawer() {
  const {
    items,
    isOpen,
    totalCount,
    subtotal,
    openBag,
    closeBag,
    updateQuantity,
    removeItem,
    clearBag,
  } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBag();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeBag]);

  const buildOrderMessage = () => {
    const lines = items.map(
      (item, index) =>
        `${index + 1}. ${item.title} (x${item.quantity}) = ${formatNaira(
          item.price * item.quantity
        )}`
    );
    return [
      "Hello ABD Naturals! I would like to place this order:",
      "",
      ...lines,
      "",
      `Total: ${formatNaira(subtotal)}`,
      "",
      "Please share delivery fee and payment details.",
    ].join("\n");
  };

  const whatsappCheckoutUrl = getWhatsAppLink(buildOrderMessage());
  const showFloatingButton = totalCount > 0 || pathname === "/shop";

  return (
    <>
      {/* Floating Shopping Bag Button (bottom-left) */}
      {showFloatingButton && !isOpen && (
        <button
          type="button"
          onClick={openBag}
          aria-label={`Open shopping bag with ${totalCount} items`}
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 bg-[#FAF7F0]/95 backdrop-blur-md hover:bg-white text-[#143725] border border-[#d6ccb8] px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer"
        >
          <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-[#163826] text-[#fed485]">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"
              />
            </svg>
            {totalCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#fed485] text-[#143725] text-[10px] font-bold flex items-center justify-center shadow-xs">
                {totalCount}
              </span>
            )}
          </span>
          <div className="text-left leading-tight">
            <div className="text-xs font-bold text-[#143725]">
              {totalCount > 0 ? `Bag (${totalCount})` : "Your Bag"}
            </div>
            {totalCount > 0 && (
              <div className="text-[11px] font-semibold text-[#556658]">
                {formatNaira(subtotal)}
              </div>
            )}
          </div>
        </button>
      )}

      {/* Slide-over Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#0d1f15]/45 backdrop-blur-xs"
            onClick={closeBag}
          />

          {/* Panel */}
          <div className="relative z-10 w-full max-w-md bg-[#FAF7F0] h-full shadow-2xl border-l border-[#e3dac7] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#e8e1d1] bg-white">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#143725]">
                  Your Shopping Bag
                </h2>
                <p className="text-xs text-[#556658] mt-0.5">
                  {totalCount === 0
                    ? "Your bag is empty"
                    : `${totalCount} ${totalCount === 1 ? "item" : "items"} ready to order`}
                </p>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Close shopping bag"
                className="w-9 h-9 rounded-full bg-[#f4efe4] hover:bg-[#e8e0cf] text-[#143725] flex items-center justify-center transition-colors cursor-pointer"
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

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-2xl bg-[#e7f0e9] text-[#163826] flex items-center justify-center mb-4">
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.6}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"
                      />
                    </svg>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#143725] mb-1.5">
                    Nothing in your bag yet
                  </h3>
                  <p className="text-xs text-[#556658] max-w-xs mb-6 leading-relaxed">
                    Add your favorite hair products or combos, then send your full order to WhatsApp in one tap.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeBag}
                    className="inline-flex items-center justify-center bg-[#163826] hover:bg-[#102b1d] text-white text-xs font-semibold px-6 py-3 rounded-full transition-colors"
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-3.5 border border-[#e6dfd1] flex items-center gap-3.5 shadow-2xs"
                  >
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#f6eee2] border border-[#ebe1cf] flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-sm font-bold text-[#143725] leading-snug truncate">
                          {item.title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="text-[11px] text-[#7a897c] hover:text-[#143725] cursor-pointer flex-shrink-0"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="text-[11px] text-[#617462] truncate mb-2">
                        {item.subtitle}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-[#dfd8c8] bg-[#FAF7F0]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            aria-label={`Decrease quantity of ${item.title}`}
                            className="w-7 h-7 flex items-center justify-center text-sm font-bold text-[#143725] hover:bg-[#ece5d5] rounded-l-full cursor-pointer"
                          >
                            -
                          </button>
                          <span className="px-2.5 text-xs font-bold text-[#143725]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label={`Increase quantity of ${item.title}`}
                            className="w-7 h-7 flex items-center justify-center text-sm font-bold text-[#143725] hover:bg-[#ece5d5] rounded-r-full cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <span className="text-xs font-bold text-[#143725]">
                          {formatNaira(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Checkout */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[#e8e1d1] bg-white space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#556658] font-medium">Subtotal</span>
                    <span className="font-serif text-lg font-bold text-[#143725]">
                      {formatNaira(subtotal)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6d7d6f]">
                    Delivery fee is confirmed on WhatsApp based on your location.
                  </p>
                </div>

                <a
                  href={whatsappCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#163826] hover:bg-[#102b1d] text-white text-xs sm:text-sm font-semibold py-3.5 px-5 rounded-xl shadow-sm hover:shadow transition-all"
                >
                  <svg
                    className="w-4 h-4 text-[#25D366] fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                  <span>Complete Order on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={clearBag}
                  className="w-full text-center text-[11px] font-semibold text-[#6f7f71] hover:text-[#143725] cursor-pointer"
                >
                  Clear Bag
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

