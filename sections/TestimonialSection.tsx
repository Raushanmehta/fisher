"use client";

import React, { useState } from "react";
import TestimonialCard from "@/components/cards/TestimonialCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";
import { siteMap, QuickTechTestimonialData } from "@/data";

export default function TestimonialSection({ data }: { data?: QuickTechTestimonialData }) {
  const [, setApi] = useState<CarouselApi>();
  const testimonials = data || siteMap.testimonial;

  return (
    <section id="testimonials" className="relative w-full bg-[#fbfbfb] text-[#1c1e1d] py-10 sm:py-16 lg:py-20 font-poppins select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-8 lg:mb-10">
          <div className="mb-2">
            <span className="text-[14px] sm:text-[15px] font-bold text-[#bd070d] tracking-wide uppercase">
              {testimonials.tag}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] font-bold text-[#1a1a1a] leading-[1.28] tracking-tight font-roboto">
            {testimonials.headline}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#666] font-normal tracking-wide max-w-xl mx-auto">
            {testimonials.description}
          </p>
        </div>

        {/* Shadcn UI Carousel - Aligned directly to Navbar max-w-7xl */}
        <div className="w-full relative px-4 sm:px-8 md:px-8">
          <Carousel
            setApi={setApi}
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.items.map((testimonial: { id: number; image: string; quote: string; author: string; role: string }) => (
                <CarouselItem key={testimonial.id} className="basis-full">
                  <TestimonialCard {...testimonial} />
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Carousel Navigation Buttons */}
            <CarouselPrevious className="absolute -left-2 sm:-left-4 md:-left-6 lg:-left-7 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#bd070d] text-black border-0 hover:bg-[#a6060b] hover:text-white z-10 shadow-lg hover:scale-105 active:scale-95 transition-all" />
            <CarouselNext className="absolute -right-2 sm:-right-4 md:-right-6 lg:-right-7 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#bd070d] text-black border-0 hover:bg-[#a6060b] hover:text-white z-10 shadow-lg hover:scale-105 active:scale-95 transition-all" />
          </Carousel>
        </div>

      </div>
    </section>
  );
}
