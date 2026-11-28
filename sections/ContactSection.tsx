"use client";

import React, { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaArrowRight } from "react-icons/fa";
import { siteMap, QuickTechContactData } from "@/data";

export default function ContactSection({ data }: { data?: QuickTechContactData }) {
  const contactSection = data || siteMap.contact;
  const contact = siteMap.footer.contact;

  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    phone: "",
    serviceName: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(contactSection.form.successMessage || "Thank you! Your request has been submitted.");
  };

  return (
    <section id="contact" className="w-full bg-white text-[#1c1e1d] py-10 sm:py-16 lg:py-20 font-poppins select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Description & Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Pill Tag */}
            <div>
              <span className="text-[14px] sm:text-[15px] font-bold text-[#bd070d] tracking-wide uppercase">
                {contactSection.tag}
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] font-bold text-[#1a1a1a] leading-[1.28] tracking-tight font-roboto">
              {contactSection.headlineMain}
              <span className="text-[#bd070d] block sm:inline">
                {contactSection.headlineHighlight}
              </span>
            </h2>

            {/* Subtext description */}
            <p className="text-sm sm:text-base text-[#666] leading-relaxed max-w-lg">
              {contactSection.description}
            </p>

            {/* Contact Info Items */}
            <div className="space-y-6 pt-3">
              
              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="w-13 h-13 rounded-full bg-[#fdf2f2] text-[#bd070d] flex items-center justify-center shrink-0 shadow-xs border border-[#fbd5d5]">
                  <FaMapMarkerAlt className="w-5 h-5" />
                </div>
                <div className="border-l-3 border-[#bd070d] pl-4 leading-snug">
                  <span className="text-xs text-[#777] block font-medium">
                    {contactSection.locationTitle}
                  </span>
                  <span className="text-[15px] sm:text-[16px] font-bold text-[#1c1e1d] font-roboto">
                    {contact.address}
                  </span>
                </div>
              </div>

              {/* Office Number */}
              <div className="flex items-center gap-4">
                <div className="w-13 h-13 rounded-full bg-[#fdf2f2] text-[#bd070d] flex items-center justify-center shrink-0 shadow-xs border border-[#fbd5d5]">
                  <FaPhoneAlt className="w-5 h-5" />
                </div>
                <div className="border-l-3 border-[#bd070d] pl-4 leading-snug">
                  <span className="text-xs text-[#777] block font-medium">
                    {contactSection.phoneTitle}
                  </span>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="text-[15px] sm:text-[16px] font-bold text-[#1c1e1d] font-roboto hover:text-[#bd070d] transition-colors"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="w-13 h-13 rounded-full bg-[#fdf2f2] text-[#bd070d] flex items-center justify-center shrink-0 shadow-xs border border-[#fbd5d5]">
                  <FaEnvelope className="w-5 h-5" />
                </div>
                <div className="border-l-3 border-[#bd070d] pl-4 leading-snug">
                  <span className="text-xs text-[#777] block font-medium">
                    {contactSection.mailTitle}
                  </span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-[15px] sm:text-[16px] font-bold text-[#1c1e1d] font-roboto hover:text-[#bd070d] transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Form Container Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#f4f7f9] border border-[#e5ecf0] rounded-3xl p-7 sm:p-10 lg:p-12 shadow-[0_4px_30px_rgba(0,0,0,0.04)]">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Row 1: First Name & Email Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[14px] font-bold text-[#1c1e1d] font-roboto">
                      {contactSection.form.firstNameLabel}<span className="text-[#bd070d]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={contactSection.form.firstNamePlaceholder}
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full bg-white border border-[#dde3e8] rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#bd070d]/30 focus:border-[#bd070d] transition-all placeholder:text-gray-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[14px] font-bold text-[#1c1e1d] font-roboto">
                      {contactSection.form.emailLabel}<span className="text-[#bd070d]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={contactSection.form.emailPlaceholder}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-[#dde3e8] rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#bd070d]/30 focus:border-[#bd070d] transition-all placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* Row 2: Phone Number & Service Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[14px] font-bold text-[#1c1e1d] font-roboto">
                      {contactSection.form.phoneLabel}<span className="text-[#bd070d]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder={contactSection.form.phonePlaceholder}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-[#dde3e8] rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#bd070d]/30 focus:border-[#bd070d] transition-all placeholder:text-gray-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[14px] font-bold text-[#1c1e1d] font-roboto">
                      {contactSection.form.serviceLabel}<span className="text-[#bd070d]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={contactSection.form.servicePlaceholder}
                      value={formData.serviceName}
                      onChange={(e) => setFormData({ ...formData, serviceName: e.target.value })}
                      className="w-full bg-white border border-[#dde3e8] rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#bd070d]/30 focus:border-[#bd070d] transition-all placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* Row 3: Message */}
                <div className="space-y-2">
                  <label className="text-[14px] font-bold text-[#1c1e1d] font-roboto">
                    {contactSection.form.messageLabel}<span className="text-[#bd070d]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={contactSection.form.messagePlaceholder}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-[#dde3e8] rounded-xl px-4 py-3.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#bd070d]/30 focus:border-[#bd070d] transition-all placeholder:text-gray-400 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-4 bg-[#bd070d] hover:bg-[#a6060b] active:scale-95 text-white font-extrabold uppercase text-[14.5px] sm:text-[15px] tracking-wider font-roboto pl-7 pr-2.5 py-3 rounded-2xl shadow-lg hover:shadow-xl hover:scale-102 transition-all duration-200"
                  >
                    <span>{contactSection.form.buttonText}</span>
                    <span className="w-8 h-8 rounded-full bg-white text-[#bd070d] flex items-center justify-center shadow-xs group-hover:translate-x-1 transition-transform">
                      <FaArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
