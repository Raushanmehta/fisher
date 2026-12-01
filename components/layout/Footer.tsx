"use client";

import React from "react";
import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";
import { GiCarWheel } from "react-icons/gi";
import { siteMap, QuickTechFooterData } from "@/data";

export default function Footer({ data }: { data?: QuickTechFooterData }) {
  const footerData = data || siteMap.footer;
  const { brand, tagline, contact, menuTitle, menuLinks, infoTitle, infoLinks, socials, map, copyright } = footerData;

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "facebook":
        return <FaFacebookF className="w-3.5 h-3.5" />;
      case "linkedin":
        return <FaLinkedinIn className="w-3.5 h-3.5" />;
      case "instagram":
        return <FaInstagram className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <footer className="w-full bg-[#f9f9f9] text-[#757575] pt-16 pb-8 border-t border-[#f0f0f0] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Content Grid (Enlarged) */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 lg:gap-12 pb-14">
          
          {/* Column 1: Brand, Address & Socials */}
          <div className="col-span-2 md:col-span-4 flex flex-col justify-between space-y-5">
            <div>
              {/* Brand Logo Header (Enlarged) */}
              <Link href={brand.homeUrl || "#home"} className="flex items-center gap-3.5 w-fit">
                {/* Logo Mascot Circle */}
                <div className="w-[42px] h-[42px] rounded-full bg-[#1e2022] border-2 border-[#444] flex items-center justify-center shrink-0 shadow-inner">
                  <GiCarWheel className="w-5 h-5 text-white" />
                </div>

                {/* Brand Text */}
                <div className="flex flex-col leading-none">
                  <span className="text-[16px] font-black tracking-[0.06em] text-[#b51f1a] uppercase font-roboto">
                    {brand.name}
                  </span>
                  <span className="text-[8.5px] font-bold text-[#b51f1a] tracking-[0.14em] uppercase mt-[1.5px] font-roboto">
                    {brand.subTitle}
                  </span>
                  <span className="text-[7.5px] font-black text-[#1c1e1d] tracking-[0.08em] uppercase mt-[1px] font-roboto">
                    {brand.established}
                  </span>
                </div>
              </Link>

              {/* Subheading */}
              <p className="mt-4 text-[13px] font-bold tracking-wider text-[#555] uppercase font-roboto">
                {tagline}
              </p>

              {/* Address & Contact */}
              <div className="mt-3 text-[13.5px] leading-relaxed text-[#666]">
                {contact.addressLines && contact.addressLines.length > 0 ? (
                  contact.addressLines.map((line: string, idx: number) => <p key={idx}>{line}</p>)
                ) : (
                  <p>{contact.address}</p>
                )}
                <p className="mt-1 font-semibold text-[#1c1e1d]">
                  <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className="hover:text-[#bd070d] transition-colors">
                    {contact.phone}
                  </a>
                </p>
                <p className="text-[#bd070d]">
                  <a href={`mailto:${contact.email}`} className="hover:underline">
                    {contact.email}
                  </a>
                </p>
              </div>
            </div>

            {/* Social Icons (Enlarged) */}
            <div className="flex items-center gap-3 pt-2">
              {socials.map((social: { platform: string; url: string; label?: string }) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label || social.platform}
                  className="w-8 h-8 rounded-full bg-[#bd070d] text-white flex items-center justify-center hover:bg-[#a6060b] hover:scale-105 transition-all shadow-sm"
                >
                  {getSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Menus (Enlarged) */}
          <div className="col-span-1 md:col-span-2 space-y-3.5">
            <h3 className="text-[16px] font-bold text-[#1c1e1d] tracking-tight font-roboto">
              {menuTitle}
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#777]">
              {menuLinks.map((link: { name: string; href: string }) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-[#bd070d] transition-colors duration-150"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Information (Enlarged) */}
          <div className="col-span-1 md:col-span-2 space-y-3.5">
            <h3 className="text-[16px] font-bold text-[#1c1e1d] tracking-tight font-roboto">
              {infoTitle}
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#777]">
              {infoLinks.map((link: { name: string; href: string }) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-[#bd070d] transition-colors duration-150"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Location Map Preview (Enlarged) */}
          <div className="col-span-2 md:col-span-4 flex items-center justify-center md:justify-end">
            <div className="relative w-full max-w-[340px] h-[170px] rounded-2xl overflow-hidden shadow-md border border-gray-200 bg-[#e8f0e8]">
              <iframe
                title={`${brand.name} Location`}
                src={`https://maps.google.com/maps?q=${map.query}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full border-0 filter saturate-90 contrast-95"
                loading="lazy"
              />
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="relative -top-2 flex flex-col items-center">
                  <div className="flex items-center gap-1.5 bg-white/95 px-2.5 py-1 rounded shadow-md text-[10px] font-semibold text-gray-800 border border-gray-200">
                    <FaMapMarkerAlt className="w-3 h-3 text-[#bd070d]" />
                    <span>{map.pinLabel}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Divider & Copyright */}
        <div className="pt-6 border-t border-[#ededed] text-center">
          <p className="text-[13px] font-medium text-[#888] tracking-normal">
            {copyright.text}
            <a
              href={copyright.authorUrl || "https://lestow.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1c1e1d] hover:text-[#bd070d] transition-colors underline-offset-2 hover:underline"
            >
              {copyright.authorName || "Lestow"}
            </a>
            .
          </p>
        </div>

      </div>
    </footer>
  );
}
