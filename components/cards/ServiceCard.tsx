"use client";

import React from "react";
import Link from "next/link";
import { FaChevronRight } from "react-icons/fa";

export interface ServiceCardProps {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

export default function ServiceCard({
  title,
  category,
  description,
  image,
  icon,
}: ServiceCardProps) {
  return (
    <div className="w-full h-full min-h-[440px] bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Photo Container with fixed uniform aspect height */}
        <div className="relative h-52 w-full overflow-hidden bg-gray-100 shrink-0">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-[#bd070d] text-white p-2.5 rounded-2xl shadow-lg">
            {icon}
          </div>
        </div>

        {/* Body Content with fixed line clamp & uniform spacing */}
        <div className="p-6 pb-2 flex flex-col">
          <span className="text-[12px] font-bold uppercase tracking-wider text-[#bd070d]">
            {category}
          </span>
          <h3 className="text-xl font-bold text-[#1c1e1d] font-roboto leading-snug line-clamp-2 min-h-[48px] flex items-center">
            {title}
          </h3>
          <p className="text-[13.5px] text-[#666] leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>
      </div>

      {/* Footer Action - Aligned at the bottom across all cards */}
      <div className="px-6 pb-5 pt-3 border-t border-gray-100">
        <Link
          href="#contact"
          className="inline-flex items-center gap-2.5 text-sm font-bold text-[#1c1e1d] hover:text-[#bd070d] transition-colors"
        >
          <span>Request Service</span>
          <FaChevronRight className="w-3 h-3 text-[#bd070d]" />
        </Link>
      </div>
    </div>
  );
}
