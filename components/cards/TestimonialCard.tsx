"use client";

import React from "react";

export interface TestimonialCardProps {
  image: string;
  quote: string;
  author: string;
  role: string;
}

export default function TestimonialCard({
  image,
  quote,
  author,
  role,
}: TestimonialCardProps) {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-7 items-stretch">
      {/* Left: Client Portrait Photo (Compact Square) */}
      <div className="md:col-span-4 relative rounded-2xl overflow-hidden shadow-md aspect-square w-full max-w-[280px] md:max-w-none mx-auto">
        <img
          src={image}
          alt={author}
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Right: Quote Content Card (Expanded Width - md:col-span-8) */}
      <div className="md:col-span-8 bg-[#fbfbfb] border border-[#ebebeb] rounded-2xl p-6 sm:p-7 lg:p-8 flex flex-col justify-between shadow-sm">
        <div>
          {/* Red Quotation Icon */}
          <div className="mb-3">
            <span className="text-[#bd070d] text-4xl sm:text-5xl font-serif font-black leading-none block select-none">
              “
            </span>
          </div>

          {/* Testimonial Quote Text */}
          <p className="text-[13.5px] sm:text-[14.5px] leading-relaxed sm:leading-[1.65] text-[#3e3e3e] italic font-normal">
            {quote}
          </p>
        </div>

        {/* Author & Designation Info */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          <p className="text-[15px] sm:text-[16px] font-bold text-[#1c1e1d] font-roboto tracking-tight">
            &mdash; {author}
          </p>
          <p className="text-[12px] text-[#777] font-medium mt-0.5">
            {role}
          </p>
        </div>
      </div>
    </div>
  );
}
