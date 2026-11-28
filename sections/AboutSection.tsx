"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaPlay, FaChevronRight } from "react-icons/fa";
import { siteMap, QuickTechAboutData } from "@/data";

export default function AboutSection({ data }: { data?: QuickTechAboutData }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const about = data || siteMap.about;
  const contact = siteMap.footer.contact;

  return (
    <section id="about" className="relative w-full bg-white text-[#1c1e1d] py-10 sm:py-16 lg:py-20 overflow-hidden select-none font-poppins">

      {/* Subtle Ghost Watermark Background Word ("REPAIR") */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 pointer-events-none select-none z-0">
        <span className="text-[140px] sm:text-[200px] md:text-[260px] lg:text-[310px] font-black uppercase text-[#f5f5f5] tracking-widest leading-none">
          {about.watermark}
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Header Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-12 items-baseline mb-14 lg:mb-18">
          <div className="md:col-span-2">
            <span className="text-[14px] sm:text-[15px] font-bold text-[#bd070d] tracking-wide uppercase">
              {about.tag}
            </span>
          </div>

          <div className="md:col-span-10">
            <h2 className="text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] font-bold text-[#1a1a1a] leading-[1.28] tracking-tight font-roboto max-w-5xl">
              {about.headline}
            </h2>
          </div>
        </div>

        {/* 3-Column Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">

          {/* Card 1: Mechanic Image Card with Play Button */}
          <div className="relative rounded-3xl overflow-hidden shadow-md group min-h-[340px] md:min-h-[390px] flex items-end">
            <img
              src={about.mechanicCard.image}
              alt={about.mechanicCard.alt}
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label="Play introduction video"
              className="relative z-10 m-5 sm:m-6 w-14 h-14 rounded-full bg-[#bd070d] hover:bg-[#a6060b] text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-200"
            >
              <FaPlay className="w-5 h-5 ml-0.5 fill-current" />
            </button>
          </div>

          {/* Card 2: Full Service Shop Details */}
          <div className="flex flex-col justify-between">
            <div className="bg-[#f7f7f7] rounded-3xl p-7 sm:p-8 text-center relative overflow-hidden border border-gray-100 shadow-sm flex-1 flex flex-col justify-center">

              <svg
                className="absolute inset-0 w-full h-full text-black/[0.025] pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <pattern id="tireTracks" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 0,5 L 10,15 M 10,5 L 20,15 M 5,0 L 15,10" stroke="currentColor" strokeWidth="1.5" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#tireTracks)" />
              </svg>

              <div className="relative z-10 space-y-4">
                <h3 className="text-[15px] sm:text-[16px] font-black uppercase text-[#1a1a1a] tracking-wider font-roboto">
                  {about.fullServiceCard.title}
                </h3>

                <p className="text-[13px] sm:text-[13.5px] leading-relaxed text-[#555]">
                  {about.fullServiceCard.description}
                </p>

                <div className="pt-2">
                  <h4 className="text-[12px] sm:text-[13px] font-extrabold uppercase text-[#1a1a1a] tracking-wider">
                    {about.fullServiceCard.visitHeading}
                  </h4>
                  <p className="text-[12.5px] text-[#555] mt-1.5 font-medium">
                    {about.fullServiceCard.visitHours}
                  </p>
                  <p className="text-[12.5px] font-bold text-[#bd070d] mt-1">
                    {about.fullServiceCard.closedDay}
                  </p>
                </div>

                <div className="pt-2 text-[12px] text-[#666] leading-relaxed">
                  <p>{about.fullServiceCard.holidays}</p>
                  <p className="font-semibold text-[#333] mt-0.5">{contact.address}</p>
                </div>
              </div>

            </div>

            {/* Bottom Call Support Row */}
            <div className="mt-5 pt-1">
              <p className="text-[13px] font-bold text-[#1c1e1d]">
                {about.callSchedule.title}
              </p>
              <p className="text-[14px] text-[#444] font-bold mt-1 font-roboto">
                <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className="hover:text-[#bd070d] transition-colors">
                  {contact.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Card 3: Tire Service & Replacement + Request CTA */}
          <div className="flex flex-col justify-between">
            <div className="bg-[#f7f7f7] rounded-3xl p-7 sm:p-8 relative overflow-hidden border border-gray-100 shadow-sm flex-1 flex flex-col justify-between">

              <div>
                <h3 className="text-[15px] sm:text-[16px] font-bold text-[#1a1a1a] tracking-tight font-roboto">
                  {about.tireServiceCard.title}
                </h3>
                <p className="text-[12.5px] sm:text-[13px] text-[#666] mt-2 leading-relaxed">
                  {about.tireServiceCard.description}
                </p>
              </div>

              {/* Tires and Motor Oil Image Representation */}
              <div className="my-5 flex items-center justify-center">
                <img
                  src={about.tireServiceCard.image}
                  alt={about.tireServiceCard.title}
                  className="h-40 sm:h-44 w-auto object-contain drop-shadow-lg rounded-xl"
                />
              </div>

            </div>

            {/* Bottom Right Request Button */}
            <div className="mt-5 flex justify-end">
              <Link
                href={about.tireServiceCard.requestButton.href}
                className="group inline-flex items-center gap-3.5 bg-[#bd070d] hover:bg-[#a6060b] text-white pl-5 pr-2 py-2 sm:py-2.5 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <span className="text-[14px] sm:text-[14.5px] font-semibold tracking-tight">{about.tireServiceCard.requestButton.text}</span>
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white text-[#bd070d] shadow-sm group-hover:scale-110 transition-transform">
                  <FaChevronRight className="w-3 h-3 stroke-2" />
                </span>
              </Link>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
