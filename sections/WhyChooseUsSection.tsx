"use client";

import React from "react";
import Link from "next/link";
import { FaChevronRight, FaMapMarkerAlt, FaTag, FaAward } from "react-icons/fa";
import { siteMap, QuickTechWhyChooseUsData } from "@/data";

export default function WhyChooseUsSection({ data }: { data?: QuickTechWhyChooseUsData }) {
  const whyChooseUs = data || siteMap.whyChooseUs;

  const getBadgeIcon = (type: string) => {
    switch (type) {
      case "location":
        return <FaMapMarkerAlt className="w-4 h-4" />;
      case "tag":
        return <FaTag className="w-4 h-4" />;
      case "award":
      default:
        return <FaAward className="w-4 h-4" />;
    }
  };

  const getBadgePosition = (index: number) => {
    switch (index) {
      case 0:
        return "top-[32%] -left-3 sm:-left-6 md:-left-8";
      case 1:
        return "top-[12%] -right-3 sm:-right-6 md:-right-8";
      case 2:
      default:
        return "bottom-[10%] -right-3 sm:-right-6 md:-right-8";
    }
  };

  return (
    <section id="why-choose-us" className="relative w-full bg-white text-[#1c1e1d] py-10 sm:py-16 lg:py-20 font-poppins select-none overflow-hidden">
      
      {/* Background Soft Reddish Ambient Glow */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 10% 25%, rgba(189, 7, 13, 0.05) 0%, transparent 70%), radial-gradient(ellipse 70% 60% at 90% 40%, rgba(189, 7, 13, 0.07) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Paragraphs & Request Button */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[14px] sm:text-[15px] font-bold text-[#bd070d] tracking-wide uppercase">
                {whyChooseUs.tag}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] font-bold text-[#1a1a1a] leading-[1.28] tracking-tight font-roboto max-w-xl">
              {whyChooseUs.headline}
            </h2>

            {whyChooseUs.paragraphs.map((para: string, idx: number) => (
              <p key={idx} className="text-sm sm:text-[15px] text-[#555] leading-relaxed max-w-xl">
                {para}
              </p>
            ))}

            <div className="pt-3">
              <Link
                href={whyChooseUs.button.href}
                className="group inline-flex items-center gap-3.5 bg-[#bd070d] hover:bg-[#a6060b] text-white pl-6 pr-2.5 py-2.5 sm:py-3 rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <span className="text-[15px] sm:text-[16px] font-semibold tracking-tight">{whyChooseUs.button.text}</span>
                <span className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#bd070d] shadow-sm group-hover:scale-110 transition-transform">
                  <FaChevronRight className="w-3 h-3 stroke-2" />
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column: Mechanic Image with Floating Badges */}
          <div className="lg:col-span-6 relative flex items-center justify-center pt-8 lg:pt-0">
            <div className="relative w-full max-w-[520px] rounded-3xl overflow-hidden shadow-2xl aspect-[4/4.2] sm:aspect-[4/4.3] bg-gray-100">
              <img
                src={whyChooseUs.image}
                alt="Professional mechanic holding wrench in modern automotive workshop"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
            </div>

            {whyChooseUs.badges.map((badge: { id: number; type: string; lines: string[] }, idx: number) => (
              <div
                key={badge.id}
                className={`absolute ${getBadgePosition(idx)} z-20 bg-white/98 backdrop-blur-md border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.15)] rounded-2xl px-4 py-3 flex items-center gap-3 hover:scale-105 transition-transform`}
              >
                <div className="w-9 h-9 rounded-full bg-[#fdf2f2] text-[#bd070d] flex items-center justify-center shrink-0 shadow-xs">
                  {getBadgeIcon(badge.type)}
                </div>
                <div className="flex flex-col leading-tight select-none">
                  {badge.lines.map((line: string, lIdx: number) => (
                    <span key={lIdx} className="text-[12px] font-black uppercase text-[#1c1e1d] font-roboto tracking-wide">
                      {line}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

    </section>
  );
}
