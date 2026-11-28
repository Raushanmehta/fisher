"use client";

import React from "react";
import { siteMap, QuickTechCtaData } from "@/data";

export default function CtaSection({ data }: { data?: QuickTechCtaData }) {
  const ctaBanner = data || siteMap.cta;
  const contact = siteMap.footer.contact;

  return (
    <section className="relative w-full overflow-hidden text-white font-poppins select-none">
      {/* Red Background with Metallic / Satin Sheen Effect */}
      <div className="absolute inset-0 bg-[#bd070d]" />
      
      {/* Diagonal Satin Light Sheen Overlay */}
      <div 
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          background:
            "linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.08) 35%, rgba(255,255,255,0.35) 45%, rgba(255,255,255,0.08) 55%, transparent 65%, rgba(255,255,255,0.25) 80%, rgba(255,255,255,0.45) 88%, transparent 95%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center">
          
          {/* Column 1: CALL US */}
          <div className="flex flex-col items-center justify-center space-y-2.5">
            <h3 className="text-lg sm:text-[20px] font-extrabold uppercase tracking-wider text-white font-roboto drop-shadow-md">
              {ctaBanner.callTitle}
            </h3>
            <a
              href={`tel:${contact.phone.replace(/\s+/g, "")}`}
              className="text-sm sm:text-[15px] text-white font-medium tracking-wide hover:underline hover:scale-105 transition-all"
            >
              tel: {contact.phone}
            </a>
          </div>

          {/* Column 2: EMAIL US */}
          <div className="flex flex-col items-center justify-center space-y-2.5">
            <h3 className="text-lg sm:text-[20px] font-extrabold uppercase tracking-wider text-white font-roboto drop-shadow-md">
              {ctaBanner.emailTitle}
            </h3>
            <a
              href={`mailto:${contact.email}`}
              className="text-sm sm:text-[15px] text-white font-medium tracking-wide hover:underline hover:scale-105 transition-all"
            >
              {contact.email}
            </a>
          </div>

          {/* Column 3: OPENING HOURS */}
          <div className="flex flex-col items-center justify-center space-y-2">
            <h3 className="text-lg sm:text-[20px] font-extrabold uppercase tracking-wider text-white font-roboto drop-shadow-md">
              {ctaBanner.hoursTitle}
            </h3>
            <p className="text-sm sm:text-[14px] text-white/95 font-normal tracking-wide">
              Monday through Friday 8am to 5pm
            </p>
            <p className="text-sm sm:text-[14.5px] font-extrabold text-white tracking-wide">
              Closed on Saturdays
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
