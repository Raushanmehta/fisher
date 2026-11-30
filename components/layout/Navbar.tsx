"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FaChevronRight, FaBars, FaTimes } from "react-icons/fa";
import { GiCarWheel } from "react-icons/gi";
import { siteMap, QuickTechNavbarData } from "@/data";

export default function Navbar({ data }: { data?: QuickTechNavbarData }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navData = data || siteMap.navbar;
  const { brand, navLinks, ctaButton } = navData;

  useEffect(() => {
    const handleScroll = () => {
      // 1. Background blur & shadow on scroll
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // 2. Active Section Detection
      // Include all trackable sections: nav links + contact section
      const allSections = [
        ...navLinks.map((item: { href: string }) => item.href.replace("#", "")),
        "contact",
      ].filter(Boolean);

      const uniqueSectionIds = [...new Set(allSections)];
      const viewportTrigger = window.innerHeight * 0.35; // top 35% of viewport

      for (let i = uniqueSectionIds.length - 1; i >= 0; i--) {
        const id = uniqueSectionIds[i];
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Element has reached or passed the trigger line
          if (rect.top <= viewportTrigger && rect.bottom > 0) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // run once on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, [navLinks, ctaButton]);

  const isActive = (href: string) => {
    const sectionId = href.replace("#", "");
    return activeSection === sectionId;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-poppins ${
        isScrolled
          ? "bg-black/80 backdrop-blur-md py-3 shadow-xl border-b border-white/10"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left: Brand / Logo Pill */}
        <Link
          href={brand.homeUrl}
          className="flex items-center gap-3 bg-[#ffffff] text-black pl-2.5 pr-4 py-1.5 rounded-full shadow-[0_3px_12px_rgba(0,0,0,0.28)] hover:scale-102 hover:opacity-95 transition-all duration-200"
        >
          {/* Logo Badge Icon */}
          <div className="w-[38px] h-[38px] rounded-full bg-[#1e2022] border-2 border-[#3f4144] flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
            <GiCarWheel className="w-5 h-5 text-white" />
          </div>

          {/* Logo Typography */}
          <div className="flex flex-col select-none leading-none pt-0.5 font-roboto">
            <span className="text-[15px] sm:text-[16px] font-black tracking-[0.06em] text-[#b51f1a] uppercase">
              {brand.name}
            </span>
            <span className="text-[7.5px] sm:text-[8px] font-bold text-[#b51f1a] tracking-[0.14em] uppercase mt-[1.5px]">
              {brand.subTitle}
            </span>
            <span className="text-[6.5px] sm:text-[7px] font-black text-[#1c1e1d] tracking-[0.08em] uppercase mt-[1px]">
              {brand.established}
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation Links Pill */}
        <nav className="hidden lg:flex items-center bg-[#2d3034]/85 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full shadow-lg">
          <ul className="flex items-center gap-1.5 text-[14px] font-medium text-white/90">
            {navLinks.map((link: { name: string; href: string }) => {
              const active = isActive(link.href);
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`relative px-4 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      active
                        ? "bg-[#bd070d] text-white font-semibold shadow-md"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: CTA Button */}
        <div className="flex items-center gap-3">
          <Link
            href={ctaButton.href}
            className="group inline-flex items-center gap-3 bg-[#bd070d] hover:bg-[#a6060b] text-white pl-4 sm:pl-5 pr-2 py-1.5 sm:py-2 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <span className="text-xs sm:text-[14px] font-semibold tracking-wide">
              <span className="hidden sm:inline">{ctaButton.text}</span>
              <span className="inline sm:hidden">{ctaButton.mobileText}</span>
            </span>
            <span className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-[#bd070d] shadow-sm group-hover:scale-110 transition-transform">
              <FaChevronRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-2" />
            </span>
          </Link>

          {/* Mobile Menu Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg bg-black/40 text-white hover:bg-black/60 focus:outline-none focus:ring-2 focus:ring-[#bd070d]"
          >
            {mobileMenuOpen ? (
              <FaTimes className="w-5 h-5 text-white" />
            ) : (
              <FaBars className="w-5 h-5 text-white" />
            )}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-black/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 transition-all duration-300">
          <ul className="flex flex-col space-y-2 text-base font-medium text-white/90">
            {navLinks.map((link: { name: string; href: string }) => {
              const active = isActive(link.href);
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-2 rounded-xl transition-colors ${
                      active
                        ? "bg-[#bd070d] text-white font-semibold"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
