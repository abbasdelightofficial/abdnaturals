"use client";

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/lib/constants";

interface PendantLinkItem {
  id: string;
  label: string;
  href: string;
  threadHeight: number;
  tilt: string;
  external?: boolean;
  isWhatsApp?: boolean;
}

const PENDANT_LINKS: PendantLinkItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    threadHeight: 38,
    tilt: "-3.2deg",
  },
  {
    id: "shop",
    label: "Shop",
    href: "/shop",
    threadHeight: 82,
    tilt: "3.4deg",
  },
  {
    id: "about",
    label: "About Us",
    href: "/about",
    threadHeight: 50,
    tilt: "-2.6deg",
  },
  {
    id: "journal",
    label: "Journal",
    href: "/journal",
    threadHeight: 96,
    tilt: "2.8deg",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    threadHeight: 62,
    tilt: "-3deg",
  },
  {
    id: "whatsapp",
    label: "Chat",
    href: SITE_CONFIG.whatsappBaseUrl,
    threadHeight: 86,
    tilt: "2.5deg",
    external: true,
    isWhatsApp: true,
  },
];

export default function PendantNavbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [isWide, setIsWide] = useState(false);
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [pastHomeHero, setPastHomeHero] = useState(false);
  const isWideRef = useRef(false);

  const isOverDarkHero = isHome && !pastHomeHero;

  const measureLayout = () => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const list = listRef.current;
    if (!header || !inner || !list) return;

    const wasOpen =
      typeof list.matches === "function" &&
      (list.matches(":popover-open") || list.classList.contains(":popover-open"));

    setIsMeasuring(true);
    header.classList.add("is-measuring", "is-wide");
    list.removeAttribute("popover");

    const fits = inner.scrollWidth <= inner.clientWidth;

    if (fits) {
      isWideRef.current = true;
      setIsWide(true);
      setMenuOpen(false);
    } else {
      header.classList.remove("is-wide");
      list.setAttribute("popover", "auto");
      isWideRef.current = false;
      setIsWide(false);
      if (wasOpen && typeof list.showPopover === "function") {
        try {
          list.showPopover();
        } catch {
          // Ignore if top-layer promotion is unavailable
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
      setIsMeasuring(false);
    });
  };

  useLayoutEffect(() => {
    measureLayout();
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const list = listRef.current;
    if (!header || !list) return;

    let lastWidth = header.clientWidth;

    const observer = new ResizeObserver(() => {
      const currentWidth = header.clientWidth;
      if (isWideRef.current || currentWidth > lastWidth) {
        measureLayout();
      }
      lastWidth = currentWidth;
    });

    observer.observe(header);
    observer.observe(list);

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setMenuOpen(toggleEvent.newState === "open");
    };

    list.addEventListener("toggle", handleToggle);

    return () => {
      observer.disconnect();
      list.removeEventListener("toggle", handleToggle);
    };
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      setPastHomeHero(y > window.innerHeight * 0.72);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [pathname]);

  const handleMenuFallbackClick = () => {
    const list = listRef.current;
    if (!list || Object.hasOwn(HTMLElement.prototype, "popover")) return;
    const isNowOpen = list.classList.toggle(":popover-open");
    setMenuOpen(isNowOpen);
  };

  const handleLinkClick = () => {
    const list = listRef.current;
    if (!isWide && list) {
      if (typeof list.hidePopover === "function") {
        try {
          list.hidePopover();
        } catch {
          // Fallback handled below
        }
      }
      list.classList.remove(":popover-open");
    }
    setMenuOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`pendant-header pointer-events-none ${
        isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-50 w-full bg-transparent ${
        isWide ? "is-wide" : ""
      } ${isMeasuring ? "is-measuring" : ""}`}
    >
      {/* Ultra-fine architectural top anchor rail */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#b8933b]/35 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={innerRef}
          className="pendant-inner flex items-start justify-between gap-6 min-h-[108px]"
        >
          {/* Left: Anchored Brand Signature */}
          <div className="pt-5 sm:pt-7 flex-shrink-0">
            <Link
              href="/"
              className={`pointer-events-auto inline-flex items-center gap-3.5 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163826] rounded-full transition-all duration-300 ${
                !isOverDarkHero && isScrolled
                  ? "bg-[#FAF7F0]/90 backdrop-blur-md border border-[#e6dfd1]/85 shadow-sm px-3.5 py-1.5"
                  : "pr-2 py-1"
              }`}
            >
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0 transition-transform duration-500 group-hover:scale-105">
                <Image
                  src="/images/abdlogo-removebg-preview.png"
                  alt="ABD Naturals Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span
                  className={`font-serif text-lg sm:text-xl font-bold tracking-[0.12em] leading-tight transition-colors ${
                    isOverDarkHero
                      ? "text-[#FAF7F0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
                      : "text-[#163826]"
                  }`}
                >
                  ABD NATURALS
                </span>
                <span className="mt-1 h-[1.5px] w-10 bg-gradient-to-r from-[#e4c475] to-transparent rounded-full transition-all duration-300 group-hover:w-16" />
              </div>
            </Link>
          </div>

          {/* Right: Suspended Navigation */}
          <nav aria-label="Primary" className="flex items-start justify-end flex-shrink-0 whitespace-nowrap">
            {/* Collapsed Mobile Trigger: Single Dangling Menu Medallion */}
            <div
              className={`pendant-menu-btn-wrap flex-col items-center ${
                isWide ? "hidden" : "flex"
              }`}
            >
              <div
                className="w-px h-6 bg-gradient-to-b from-[#163826]/10 via-[#8e7438]/50 to-[#b8933b]"
                aria-hidden="true"
              />
              <div
                className="w-2 h-2 rounded-full border-[1.5px] border-[#b8933b] bg-[#FAF7F0] -mb-[1px] z-10"
                aria-hidden="true"
              />
              <button
                type="button"
                className="pointer-events-auto pendant-menu-btn pendant-medallion w-[68px] h-[68px] rounded-full bg-[#143725] text-[#FAF7F0] border border-[#b8933b]/55 ring-1 ring-inset ring-[#e4c475]/30 shadow-[0_12px_28px_-8px_rgba(20,55,37,0.28)] flex flex-col items-center justify-center gap-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163826]"
                popoverTarget={menuId}
                popoverTargetAction="toggle"
                aria-controls={menuId}
                aria-expanded={menuOpen}
                onClick={handleMenuFallbackClick}
              >
                <svg
                  className="w-4 h-4 text-[#e4c475]"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.75}
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  {menuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 9h15M7.5 15h9"
                    />
                  )}
                </svg>
                <span className="font-serif text-[11px] font-semibold tracking-wider">
                  {menuOpen ? "Close" : "Menu"}
                </span>
              </button>
            </div>

            {/* Single Semantic Navigation List (Dangling Circles when Wide, Circular Grid Popover when Collapsed) */}
            <ul
              ref={listRef}
              id={menuId}
              className="pendant-nav-list"
              {...(!isWide ? { popover: "auto" } : {})}
            >
              {PENDANT_LINKS.map((item) => {
                const isActive =
                  !item.external &&
                  (item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href));

                const medallionClasses = isActive
                  ? "pendant-medallion relative w-[80px] h-[80px] xl:w-[86px] xl:h-[86px] rounded-full bg-[#143725] text-[#FAF7F0] border border-[#b8933b]/70 ring-1 ring-inset ring-[#e4c475]/35 shadow-[0_16px_34px_-10px_rgba(20,55,37,0.34)] flex flex-col items-center justify-center px-2 text-center hover:scale-[1.07] hover:shadow-[0_20px_40px_-10px_rgba(20,55,37,0.42)]"
                  : item.isWhatsApp
                  ? "pendant-medallion relative w-[80px] h-[80px] xl:w-[86px] xl:h-[86px] rounded-full bg-[#eff6f0]/95 backdrop-blur-md text-[#143725] border border-[#b7d3bd] ring-1 ring-inset ring-[#25D366]/20 shadow-[0_12px_28px_-10px_rgba(20,55,37,0.14)] flex flex-col items-center justify-center px-2 text-center hover:border-[#25D366]/70 hover:bg-[#e7f3e9] hover:scale-[1.07] hover:shadow-[0_18px_36px_-10px_rgba(20,55,37,0.22)]"
                  : "pendant-medallion relative w-[80px] h-[80px] xl:w-[86px] xl:h-[86px] rounded-full bg-[#FCF9F2]/95 backdrop-blur-md text-[#1a3a28] border border-[#dad0bc] ring-1 ring-inset ring-[#b8933b]/20 shadow-[0_12px_28px_-10px_rgba(20,55,37,0.13)] flex flex-col items-center justify-center px-2 text-center hover:border-[#b8933b] hover:bg-white hover:scale-[1.07] hover:shadow-[0_18px_36px_-10px_rgba(20,55,37,0.22)]";

                const innerContent = (
                  <>
                    {/* Subtle outer glow on hover */}
                    <span
                      className="pointer-events-none absolute inset-0 rounded-full opacity-0 group-hover/pendant:opacity-100 transition-opacity duration-300 bg-radial from-[#e4c475]/15 to-transparent"
                      aria-hidden="true"
                    />

                    {item.isWhatsApp && (
                      <svg
                        className="w-4 h-4 text-[#20b558] fill-current mb-0.5"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                      </svg>
                    )}

                    <span className="font-serif text-[12px] xl:text-[13px] font-semibold tracking-wide leading-tight">
                      {item.label}
                    </span>

                    {/* Non-color current page indicator (WCAG 1.4.1) */}
                    {isActive ? (
                      <span
                        className="mt-1 w-3.5 h-[2px] rounded-full bg-[#e4c475]"
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="mt-1 w-1 h-1 rounded-full bg-[#b8933b]/0 group-hover/pendant:bg-[#b8933b] transition-colors duration-300"
                        aria-hidden="true"
                      />
                    )}
                  </>
                );

                return (
                  <li
                    key={item.id}
                    className={`pendant-item flex flex-col items-center flex-shrink-0 ${
                      !isWide ? "inline-flex" : ""
                    }`}
                    style={
                      {
                        "--pendant-tilt": item.tilt,
                      } as React.CSSProperties
                    }
                  >
                    <div className="pendant-swing origin-top flex flex-col items-center">
                      {/* Vertical Thread & Brass Clasp (Visible in Wide Dangling Layout) */}
                      {isWide && (
                        <>
                          <div
                            className={`w-px transition-colors duration-300 ${
                              isOverDarkHero
                                ? "bg-gradient-to-b from-[#e4c475]/25 via-[#e4c475]/70 to-[#e4c475]"
                                : "bg-gradient-to-b from-[#163826]/10 via-[#8e7438]/45 to-[#b8933b]/80"
                            }`}
                            style={{ height: `${item.threadHeight}px` }}
                            aria-hidden="true"
                          />
                          <div
                            className={`w-2 h-2 rounded-full border-[1.5px] -mb-[1px] z-10 shadow-2xs transition-colors duration-300 ${
                              isOverDarkHero
                                ? "border-[#e4c475] bg-[#143725]"
                                : "border-[#b8933b] bg-[#FAF7F0]"
                            }`}
                            aria-hidden="true"
                          />
                        </>
                      )}

                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Chat with ABD Naturals on WhatsApp"
                          onClick={handleLinkClick}
                          className={`pointer-events-auto pendant-link group/pendant ${medallionClasses} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163826]`}
                        >
                          {innerContent}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={handleLinkClick}
                          className={`pointer-events-auto pendant-link group/pendant ${medallionClasses} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163826]`}
                        >
                          {innerContent}
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
