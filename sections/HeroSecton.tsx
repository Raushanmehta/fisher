"use client";

import Link from "next/link";
import Image from "next/image";
import { FaChevronRight } from "react-icons/fa";
import { siteMap, QuickTechHeroData } from "@/data";

export default function HeroSection({ data }: { data?: QuickTechHeroData }) {
  const hero = data || siteMap.hero;

  return (
    <section id="home" className="relative w-full min-h-[700px] lg:min-h-[820px] xl:min-h-[880px] flex items-center justify-between text-white overflow-hidden bg-black select-none font-poppins">

      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={hero.bannerImage}
          alt={hero.heading}
          fill
          priority
          className="object-cover object-center lg:object-[center_35%]"
        />
        {/* Cinematic dark gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50 z-10" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 sm:pt-40 pb-24 flex flex-col justify-between min-h-[640px] lg:min-h-[740px]">

        {/* Main Heading & Action Buttons (Enlarged) */}
        <div className="max-w-3xl lg:max-w-2xl mt-auto pb-8">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[54px] font-black text-white tracking-tight leading-[1.14] drop-shadow-lg font-roboto">
            {hero.heading}
          </h1>

          {/* Action Buttons Row */}
          <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5 font-poppins">

            {/* 1. Request Button */}
            <Link
              href={hero.requestButton.href}
              className="group inline-flex items-center gap-3.5 bg-white text-[#1c1e1d] pl-5 pr-2 py-2 sm:py-2.5 rounded-full shadow-xl hover:bg-gray-100 hover:scale-102 active:scale-98 transition-all duration-200"
            >
              <span className="text-[14.5px] sm:text-[15.5px] font-semibold text-[#1c1e1d]">{hero.requestButton.text}</span>
              <span className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#bd070d] text-white shadow-sm group-hover:bg-[#a6060b] group-hover:scale-105 transition-all duration-150">
                <FaChevronRight className="w-3 h-3 stroke-2" />
              </span>
            </Link>

            {/* 2. Know More Button */}
            <Link
              href={hero.secondaryButton.href}
              className="group inline-flex items-center gap-3.5 bg-[#424548]/75 hover:bg-[#52565a]/85 backdrop-blur-md border border-white/20 text-white pl-5 pr-2 py-2 sm:py-2.5 rounded-full shadow-xl hover:scale-102 active:scale-98 transition-all duration-200"
            >
              <span className="text-[14.5px] sm:text-[15.5px] font-medium text-gray-100">{hero.secondaryButton.text}</span>
              <span className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 text-white group-hover:bg-white/30 group-hover:scale-105 transition-all duration-150">
                <FaChevronRight className="w-3 h-3 stroke-2" />
              </span>
            </Link>
          </div>
        </div>

        {/* Lower Banner Row: Social Proof Badge */}
        <div className="w-full flex justify-end pt-10">

          {/* Floating Trust Card */}
          <div className="flex flex-col items-start sm:items-end gap-2.5 font-poppins">
            <p className="text-[14px] sm:text-[15px] font-bold text-white tracking-wide drop-shadow-md">
              {hero.trustBadge.title}
            </p>

            <div className="flex items-center gap-4 bg-[#3e4247]/85 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3.5 shadow-2xl hover:scale-102 transition-transform duration-200">
              {/* Customer Avatars */}
              <div className="flex items-center -space-x-2.5 shrink-0 p-0.5">
                {hero.trustBadge.avatars.map((avatar: string, idx: number) => (
                  <img
                    key={idx}
                    className="inline-block h-10 w-10 sm:h-11 sm:w-11 shrink-0 aspect-square rounded-full ring-2 ring-white/80 object-cover"
                    src={avatar}
                    alt={`Client avatar ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Stats Text */}
              <div className="flex flex-col leading-tight pr-1">
                <span className="text-lg sm:text-xl font-black text-white tracking-tight font-roboto">
                  {hero.trustBadge.count}
                </span>
                <span className="text-[11.5px] sm:text-[12px] text-gray-200 font-medium whitespace-nowrap">
                  {hero.trustBadge.label}
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
