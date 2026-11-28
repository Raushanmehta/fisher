"use client";

import React, { useState } from "react";
import { GiCarWheel, GiCarBattery, GiOilDrum, GiWrench, GiDisc } from "react-icons/gi";
import ServiceCard from "@/components/cards/ServiceCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";
import { siteMap, QuickTechServiceData } from "@/data";

export default function ServiceSection({ data }: { data?: QuickTechServiceData }) {
  const [, setApi] = useState<CarouselApi>();
  const services = data || siteMap.service;

  const getServiceIcon = (iconType: string) => {
    switch (iconType) {
      case "wheel":
        return <GiCarWheel className="w-6 h-6" />;
      case "brake":
        return <GiDisc className="w-6 h-6" />;
      case "oil":
        return <GiOilDrum className="w-6 h-6" />;
      case "battery":
        return <GiCarBattery className="w-6 h-6" />;
      case "wrench":
      default:
        return <GiWrench className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="w-full bg-[#fbfbfb] text-[#1c1e1d] py-10 sm:py-16 lg:py-20 font-poppins select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          {/* Header with Navigation Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-10">
            <div>
              <span className="text-[14px] sm:text-[15px] font-bold text-[#bd070d] tracking-wide uppercase block mb-1.5">
                {services.tag}
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] font-bold text-[#1a1a1a] leading-[1.28] tracking-tight font-roboto">
                {services.headline}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#666] max-w-2xl leading-relaxed">
                {services.description}
              </p>
            </div>

            {/* Navigation Buttons linked to Embla Carousel */}
            <div className="flex items-center gap-3.5">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
          </div>

          {/* Carousel Content */}
          <CarouselContent className="-ml-5 lg:-ml-6">
            {services.items.map((service: { id: number; title: string; category: string; description: string; image: string; iconType: string }) => (
              <CarouselItem
                key={service.id}
                className="pl-5 lg:pl-6 basis-full sm:basis-1/2 lg:basis-1/3"
              >
                <div className="h-full">
                  <ServiceCard
                    id={service.id}
                    title={service.title}
                    category={service.category}
                    description={service.description}
                    image={service.image}
                    icon={getServiceIcon(service.iconType)}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

      </div>
    </section>
  );
}
