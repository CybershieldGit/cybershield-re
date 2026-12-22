"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const BRAND_CARDS = [
  {
    id: "adlyngo",
    name: "Adlyngo",
    headline: "Growth & Digital Marketing",
    description: "Performance marketing, content, UGC and digital growth for modern brands.",
    link: "https://www.adlyngo.com",
    artImage: "/images/brands/adlyngo-art.jpg",
    accent: "#FF4500",
    ctaTextClass: "text-gray-900 group-hover:text-[#FF3B30]",
    ctaCircleClass: "border border-gray-200 text-gray-700 bg-white group-hover:border-[#FF3B30] group-hover:bg-[#FF3B30] group-hover:text-white",
    renderLogo: () => (
      <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none">
        <path d="M18 4L32 30H23L18 20L13 30H4L18 4Z" fill="url(#adlyngo-gradient)" />
        <path d="M18 20L22.5 29H13.5L18 20Z" fill="#FF8A65" />
        <defs>
          <linearGradient id="adlyngo-gradient" x1="4" y1="4" x2="32" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF3B30" />
            <stop offset="1" stopColor="#FF6B00" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: "phonotell",
    name: "Phonotell",
    headline: "AI Communication Infrastructure",
    description: "AI voice agents and intelligent IVR systems for enterprises.",
    link: "https://www.phonotel.com",
    artImage: "/images/brands/phonotell-art.jpg",
    accent: "#6366F1",
    ctaTextClass: "text-[#6366F1] group-hover:text-[#4F46E5]",
    ctaCircleClass: "border border-purple-300 text-purple-600 bg-purple-50/60 group-hover:bg-[#6366F1] group-hover:border-[#6366F1] group-hover:text-white",
    renderLogo: () => (
      <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none">
        <rect x="5" y="6" width="9" height="24" rx="4.5" fill="#3B82F6" />
        <path d="M14 6H23C27.5 6 31 9.5 31 14C31 18.5 27.5 22 23 22H14V6Z" fill="url(#phonotell-gradient)" />
        <defs>
          <linearGradient id="phonotell-gradient" x1="14" y1="6" x2="31" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B82F6" />
            <stop offset="1" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: "converro",
    name: "Converro",
    headline: "Enterprise CRM & Workflow",
    description: "A unified platform to manage customers, workflows and operations.",
    link: "https://www.converro.io",
    artImage: "/images/brands/converro-art.jpg",
    accent: "#10B981",
    ctaTextClass: "text-gray-900 group-hover:text-[#10B981]",
    ctaCircleClass: "border border-gray-200 text-gray-700 bg-white group-hover:border-[#10B981] group-hover:bg-[#10B981] group-hover:text-white",
    renderLogo: () => (
      <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none">
        <path
          d="M26 12C23 8.5 18 8.5 14.5 11.5C10 15 9.5 22 13.5 26.5C17.5 30.5 24 30.5 27.5 26.5L30.5 29.5C25 35 16 35 10 29.5C4 23.5 4.5 13.5 11 8.5C16.5 4 25 4 30 9.5L26 12Z"
          fill="url(#converro-gradient)"
        />
        <defs>
          <linearGradient id="converro-gradient" x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00E699" />
            <stop offset="1" stopColor="#059669" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: "ids",
    name: "iDS",
    headline: "Professional Technology Education",
    description: "Live, industry-focused learning in digital, data, marketing and more.",
    link: "https://idigitalstudies.com/",
    artImage: "/images/brands/ids-art.jpg",
    accent: "#FF3B30",
    ctaTextClass: "text-gray-900 group-hover:text-[#FF3B30]",
    ctaCircleClass: "bg-[#FF3B30] text-white shadow-sm group-hover:bg-[#D32F2F]",
    renderLogo: () => (
      <div className="font-display font-black text-2xl tracking-tighter leading-none flex items-center">
        <span className="text-gray-900">i</span>
        <span className="text-gray-900">D</span>
        <span className="text-[#FF3B30]">S</span>
      </div>
    ),
  },
  {
    id: "phonovoice",
    name: "PhonoVoice",
    headline: "AI Calling Agent",
    description: "An AI calling agent that makes and answers your business calls.",
    link: "https://phonovoice.phonotel.com/",
    artImage: "/images/brands/phonotell-art.jpg",
    accent: "#6A2BD6",
    ctaTextClass: "text-gray-900 group-hover:text-[#6A2BD6]",
    ctaCircleClass: "border border-gray-200 text-gray-700 bg-white group-hover:border-[#6A2BD6] group-hover:bg-[#6A2BD6] group-hover:text-white",
    renderLogo: () => (
      <svg viewBox="0 0 691 691" className="w-8 h-8 shrink-0" fill="none">
        <path d="M290.098 685.152C287.934 692.761 278.216 692.907 245.615 685.81C137.47 662.141 48.4314 581.807 12.9333 475.718C-11.55 402.611 3.57393 322.376 18.5807 248.907C31.1703 187.163 57.2021 75.903 80.0064 0L373.122 0.585325C373.122 0.585325 349.693 123.348 339.307 135.08C334.32 140.714 327.613 146.476 272.642 146.586C267.618 146.586 262.924 146.586 258.523 146.586C228.196 146.476 211.914 146.439 201.536 154.231C188.004 164.438 184.63 188.107 173.372 242.651C153.679 338.058 151.405 357.556 156.393 387.92C167.321 454.902 217.011 510.544 286.944 534.176C317.528 544.529 318.371 548.7 304.033 619.157C297.395 651.935 291.124 681.64 290.098 685.152Z" fill="#0B1245" />
        <path d="M333.088 481.574C331.523 488.32 328.757 489.742 317.585 489.596C281.922 489.086 239.162 459.332 220.166 421.775C203.499 388.813 203.754 361.793 221.549 277.309C229.446 239.642 241.19 210.399 243.664 207.445C247.267 203.07 256.448 198.075 305.358 198.075C358.161 198.038 367.295 197.163 377.085 191.183C391.896 182.14 402.323 173.863 417.571 94.5928C432.819 15.3223 436.875 1.13817 436.875 1.13817C529.571 0.257128 628.54 3.04905 673.818 94.5928C718.87 185.787 671.889 297.218 573.015 333.571C553.8 340.645 541.645 341.739 460.893 343.635L370.28 345.75L363.547 354.866C359.544 360.298 352.448 386.041 345.934 418.676C339.929 448.758 334.179 477.053 333.088 481.574Z" fill="#6A2BD6" />
      </svg>
    ),
  },
  {
    id: "skillgrow",
    name: "Skillgrow",
    headline: "Accessible Digital Learning",
    description: "Affordable, recorded courses to build practical skills.",
    link: "/ecosystem#skillgrow",
    artImage: "/images/brands/skillgrow-art.jpg",
    accent: "#FF7A00",
    ctaTextClass: "text-gray-900 group-hover:text-[#FF7A00]",
    ctaCircleClass: "border border-gray-200 text-gray-700 bg-white group-hover:border-[#FF7A00] group-hover:bg-[#FF7A00] group-hover:text-white",
    renderLogo: () => (
      <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none">
        <rect x="5" y="16" width="5.5" height="15" rx="2.75" fill="#FF7A00" />
        <rect x="12.5" y="11.5" width="5.5" height="19.5" rx="2.75" fill="#FF5252" />
        <rect x="20" y="7" width="5.5" height="24" rx="2.75" fill="#FF4081" />
        <rect x="27.5" y="3.5" width="5.5" height="27.5" rx="2.75" fill="#E040FB" />
      </svg>
    ),
  },
];

export default function WppBrandsMatrix() {
  return (
    <section className="py-24 sm:py-32 bg-[#ece8df] relative w-full border-t border-[#ded6c7]" id="the-collective">
      <div className="max-w-[1720px] mx-auto px-6 sm:px-12 lg:px-16 xl:px-20 2xl:px-24 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fbf9f4] border border-[#ded6c7] text-xs font-mono font-bold text-[#0A1333]">
            <span className="w-2 h-2 rounded-full bg-[#1CA3BB] animate-pulse" />
            <span>THE CYBERSHIELD HOLDING COLLECTIVE</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-[#0A1333] tracking-tight leading-[1.08]">
            Six specialized brands. <br />
            <span className="font-normal italic">One unified architecture.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#0A1333]/80 leading-relaxed max-w-2xl">
            CyberShield serves as the enterprise parent company, powering a distributed network of standalone leaders in Conversational AI, Workflow CRM, AI Calling Agents, Performance Media, and Technical Education.
          </p>
        </div>

        {/* 6 Specialized Brands Grid: High-Readability DOM Typography + Ultra-Crisp Art */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 lg:gap-5 w-full pt-2">
          {BRAND_CARDS.map((brand) => (
            <a
              key={brand.id}
              href={brand.link}
              target={brand.link.startsWith("http") ? "_blank" : "_self"}
              rel={brand.link.startsWith("http") ? "noopener noreferrer" : ""}
              className="group bg-white rounded-3xl border border-gray-100/90 shadow-[0_4px_24px_rgba(10,19,51,0.05)] hover:shadow-[0_22px_50px_rgba(10,19,51,0.12)] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer h-full"
              aria-label={`${brand.name} - ${brand.headline}`}
            >
              {/* Top Typography & Details Section */}
              <div className="p-5 sm:p-6 pb-2 flex flex-col flex-1">
                {/* Brand Logo Emblem & Name */}
                <div className="flex items-center gap-2.5">
                  {brand.renderLogo()}
                  {brand.id !== "ids" && (
                    <span className="font-display font-bold text-lg text-gray-900 tracking-tight">
                      {brand.name}
                    </span>
                  )}
                </div>

                {/* Headline */}
                <h3 className="font-display font-bold text-[15px] sm:text-[16px] text-[#0A1333] tracking-tight leading-snug mt-4 min-h-[44px]">
                  {brand.headline}
                </h3>

                {/* Description */}
                <p className="text-[12px] sm:text-[12.5px] text-gray-500 leading-relaxed mt-2 min-h-[56px]">
                  {brand.description}
                </p>

                {/* Visit Site CTA Row */}
                <div className="flex items-center justify-between pt-4 pb-2 border-t border-gray-100/60 mt-auto">
                  <span className={`text-xs font-bold tracking-tight flex items-center gap-1.5 transition-colors ${brand.ctaTextClass}`}>
                    Visit Site <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${brand.ctaCircleClass}`}>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
                  </span>
                </div>
              </div>

              {/* Bottom Visual Graphic: Crystal Clear 8K Studio Artwork */}
              <div className="relative w-full h-44 sm:h-48 overflow-hidden rounded-b-3xl mt-auto bg-gray-50">
                <Image
                  src={brand.artImage}
                  alt={`${brand.name} visual preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 17vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </a>
          ))}
        </div>

        {/* Parent Synergy Statement */}
        <div className="bg-[#f6f3eb] rounded-3xl p-8 border border-[#ded6c7] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-3xl space-y-1">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1CA3BB]">
              ENTERPRISE ECOSYSTEM SYNERGY
            </span>
            <h4 className="font-display font-bold text-xl text-[#0A1333]">
              Need a unified solution combining AI software, voice agents, and marketing?
            </h4>
            <p className="text-xs text-[#0A1333]/80 leading-relaxed">
              CyberShield offers consolidated enterprise master service agreements (MSAs) that span across all 6 sister brands under unified governance and SLAs.
            </p>
          </div>
          <a
            href="/contact"
            className="btn-primary flex-shrink-0"
          >
            <span>Consolidated Enterprise Inquiries</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
