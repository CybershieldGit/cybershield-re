"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles, ExternalLink, ChevronRight } from "lucide-react";
import { useModal } from "@/context/ModalContext";

// The 6 Sister Brands Data Matrix
const SISTER_BRANDS = [
  {
    id: "phonotell",
    position: "left",
    index: "01",
    name: "PhonoTell",
    pillar: "Enterprise Voice AI & Telephony",
    category: "IVR & Voice Intelligence",
    tagline: "Sub-200ms autonomous voice AI agents & smart IVR.",
    description:
      "Carrier-grade programmable voice infrastructure powering next-generation conversational AI agents, smart multi-lingual IVR, and automated real-time call intelligence.",
    problemCatered: "Overloaded phone lines, slow human response, and costly telecom overhead.",
    shortProblem: "Voice Telecom & Support Latency",
    solutionDelivered: "Sub-200ms autonomous conversational voice AI agents & smart IVR.",
    highlights: ["Autonomous Voice AI", "Smart Enterprise IVR", "Sub-200ms Latency"],
    link: "https://www.phonotel.com",
    externalLabel: "Visit PhonoTell",
    accent: "#6366F1",
    glowColor: "rgba(99, 102, 241, 0.25)",
    artImage: "/images/brands/phonotell-art.jpg",
    logo: { src: "/images/brands/logos/phonotell.svg", width: 3538, height: 691, displayWidth: 146 },
  },
  {
    id: "phonovoice",
    position: "left",
    index: "02",
    name: "PhonoVoice",
    pillar: "AI Calling Agent",
    category: "AI Calling Agent",
    tagline: "AI calling agent that makes and answers your business calls.",
    description:
      "AI calling agent that makes and answers phone calls for your business, talks naturally with leads and customers, and hands over to your team when needed.",
    problemCatered: "Missed calls, slow lead follow-up, and repetitive manual dialing.",
    shortProblem: "Missed Calls & Slow Follow-up",
    solutionDelivered: "An AI calling agent that handles inbound and outbound calls.",
    highlights: ["Outbound Calling", "Inbound Answering", "Human Handoff"],
    link: "https://phonovoice.phonotel.com/",
    externalLabel: "Visit PhonoVoice",
    accent: "#6A2BD6",
    glowColor: "rgba(106, 43, 214, 0.25)",
    artImage: "/images/brands/phonotell-art.jpg",
    logo: { src: "/images/brands/logos/phonovoice.svg", width: 4470, height: 691, displayWidth: 168 },
  },
  {
    id: "converro",
    position: "left",
    index: "03",
    name: "Converro",
    pillar: "Enterprise Workflow CRM",
    category: "CRM & Operational Pipelines",
    tagline: "Central operational CRM for pipelines & complex workflows.",
    description:
      "The unified operational hub for enterprise teams. Deep workflow automation, customer journey mapping, and relationship intelligence across global pipelines.",
    problemCatered: "Fragmented lead data silos, broken handoffs, and operational workflow chaos.",
    shortProblem: "Data Silos & Workflow Chaos",
    solutionDelivered: "Centralized operational CRM uniting pipelines and team automation.",
    highlights: ["Workflow Automation", "Pipeline Intelligence", "SOC 2 Type II"],
    link: "https://www.converro.io",
    externalLabel: "Visit Converro",
    accent: "#10B981",
    glowColor: "rgba(16, 185, 129, 0.25)",
    artImage: "/images/brands/converro-art.jpg",
    logo: { src: "/images/brands/logos/converro.svg", width: 6201, height: 821, displayWidth: 168 },
  },
  {
    id: "ids",
    position: "right",
    index: "04",
    name: "iDS",
    fullName: "Institute of Digital Studies",
    pillar: "Premier Live EdTech",
    category: "Live Cohorts (Online & Offline)",
    tagline: "Live cohort academy in digital skills, AI & web engineering.",
    description:
      "Interactive live cohort academy offering intensive online and offline courses in Digital Marketing, Data Science, AI platforms, and Full-Stack Engineering.",
    problemCatered: "Severe scarcity of industry-ready tech, AI, and data engineering talent.",
    shortProblem: "High-Tier Tech Talent Shortage",
    solutionDelivered: "Intensive live cohorts led by practitioner faculty with real-world builds.",
    highlights: ["Live Cohorts (Online & Offline)", "Data Science & AI", "Industry Faculty"],
    link: "https://idigitalstudies.com/",
    externalLabel: "Explore iDS",
    accent: "#FF3B30",
    glowColor: "rgba(255, 59, 48, 0.25)",
    artImage: "/images/brands/ids-art.jpg",
    logo: { src: "/images/brands/logos/ids.svg", width: 3972, height: 664, displayWidth: 160 },
  },
  {
    id: "skillgrow",
    position: "right",
    index: "05",
    name: "SkillGrow",
    pillar: "Accessible On-Demand EdTech",
    category: "Recorded Masterclasses",
    tagline: "Self-paced pre-recorded masterclasses for digital upskilling.",
    description:
      "Self-paced learning platform giving aspiring professionals, students, and teams affordable, immediate access to world-class tech and marketing masterclasses.",
    problemCatered: "Expensive, rigid training programs that prevent continuous workforce upskilling.",
    shortProblem: "Scalable Team Training Barriers",
    solutionDelivered: "Self-paced, modular masterclasses engineered for accessible upskilling.",
    highlights: ["Pre-recorded Masterclasses", "Self-Paced Learning", "Affordable Access"],
    link: "/ecosystem#skillgrow",
    externalLabel: "Start Learning",
    linkDisabled: true,
    accent: "#FF7A00",
    glowColor: "rgba(255, 122, 0, 0.25)",
    artImage: "/images/brands/skillgrow-art.jpg",
    logo: { src: "/images/brands/logos/skillgrow.svg", width: 3108, height: 440, displayWidth: 164 },
  },
  {
    id: "adlyngo",
    position: "right",
    index: "06",
    name: "Adlyngo",
    pillar: "Growth & Performance Media",
    category: "Agency / Media & UGC",
    tagline: "Viral UGC pipelines & programmatic paid advertising.",
    description:
      "Full-funnel digital growth agency specializing in high-converting UGC creative studios, performance paid acquisition, and programmatic brand scaling.",
    problemCatered: "Customer acquisition bottlenecks, ad fatigue, and high CAC.",
    shortProblem: "Acquisition & CAC Fatigue",
    solutionDelivered: "Viral UGC pipelines & high-converting paid media campaigns.",
    highlights: ["UGC Creator Studios", "Performance Paid Ads", "Full-Funnel Scaling"],
    link: "https://www.adlyngo.com",
    externalLabel: "Visit Adlyngo",
    accent: "#FF4500",
    glowColor: "rgba(255, 69, 0, 0.25)",
    artImage: "/images/brands/adlyngo-art.jpg",
    logo: { src: "/images/brands/logos/adlyngo.svg", width: 3241, height: 638, displayWidth: 142 },
  },
];

function BrandLogo({ brand }) {
  const { src, width, height, displayWidth } = brand.logo;
  return (
    <img
      src={src}
      alt={brand.name}
      width={width}
      height={height}
      className="block h-auto max-w-full"
      style={{ width: displayWidth }}
    />
  );
}

export default function NeurexPlatformSection() {
  const { openConsultation } = useModal();
  const [activeBrandId, setActiveBrandId] = useState(SISTER_BRANDS[0].id);
  const activeBrand = SISTER_BRANDS.find((b) => b.id === activeBrandId);
  const leftBrands = SISTER_BRANDS.filter((b) => b.position === "left");
  const rightBrands = SISTER_BRANDS.filter((b) => b.position === "right");

  return (
    <section className="w-full py-20 sm:py-24 lg:py-28 bg-white text-[#000416] relative overflow-hidden border-b border-[#ebebeb]/60" id="sister-brands">
      {/* Background Subtle Accent Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-gradient-to-tr from-[#1ca3bb]/10 via-[#1ca3bb]/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Container: max-w 1240px as per Neurex design standards */}
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-10">
        
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-12 sm:mb-14 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[620px]"
          >
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f7f7f8] border border-[#ebebeb] text-xs font-semibold text-[#4a4d5a] uppercase tracking-wider mb-4">
              <span className="w-2 h-2 rounded-full bg-[#1CA3BB] animate-pulse" />
              <span>The Operating Collective</span>
              <span className="text-[#a0a3af]">·</span>
              <span className="text-[#000416] font-bold">06 Specialized Brands</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-medium leading-[1.12] lg:leading-[56px] tracking-[-1.2px] lg:tracking-[-1.5px] text-[#000416]">
              One collective powering <br className="hidden sm:block" />
              6 specialized sister brands
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="self-start md:self-auto flex items-center gap-3"
          >
            <div className="btn-wrap">
              <button
                onClick={() => openConsultation("Sister Brands Section CTA")}
                className="btn-01-neon text-white font-medium px-6 py-2.5 sm:px-7 sm:py-3 shadow-sm hover:shadow-md"
              >
                <span className="btn-text-wrap">
                  <span className="btn-text _01">Explore The Collective</span>
                  <span className="btn-text _02">Explore The Collective</span>
                </span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* 3-Column Layout Grid: 3 Left Brands, 1 Center Dynamic Card Stage, 3 Right Brands */}
        <div 
          className="grid grid-cols-1 lg:grid-cols-[1fr_1.65fr_1fr] gap-8 lg:gap-10 items-center"
        >
          
          {/* Left Column: PhonoTell, PhonoVoice, Converro (order-1: 2-column grid on mobile, vertical column on desktop) */}
          <div className="order-1 grid grid-cols-2 lg:flex lg:flex-col gap-3.5 sm:gap-5 lg:gap-6">
            {leftBrands.map((brand) => {
              const isActive = activeBrandId === brand.id;
              return (
                <div
                  key={brand.id}
                  onMouseEnter={() => setActiveBrandId(brand.id)}
                  onClick={() => setActiveBrandId(brand.id)}
                  tabIndex={0}
                  onFocus={() => setActiveBrandId(brand.id)}
                  className={`group relative flex flex-col justify-between lg:min-h-[198px] p-3.5 sm:p-5 lg:p-6 rounded-2xl transition-all duration-300 cursor-pointer border text-left outline-none ${
                    isActive
                      ? "scale-[1.01]"
                      : "bg-white border-[#f0f0f2] hover:border-[#d9d9df] hover:bg-[#fbfbfd]"
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundColor: `${brand.accent}14`,
                          borderColor: brand.accent,
                          boxShadow: `0 0 0 1px ${brand.accent}, 0 12px 32px -8px ${brand.glowColor}`,
                        }
                      : undefined
                  }
                >
                  <div className="flex items-center justify-between gap-2 mb-2 sm:mb-3">
                    {/* Brand logo */}
                    <h3 className="h-11 sm:h-13 flex-1 min-w-0 flex items-center">
                      <BrandLogo brand={brand} />
                    </h3>

                    {/* Brand index & pillar badge */}
                    <div className="flex items-center gap-1">
                      <span className="text-[11px] font-mono font-bold text-[#8f92a1]">
                        {brand.index}
                      </span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 ${
                          isActive ? "text-[#000416] translate-x-0.5" : "text-[#c2c4ce] group-hover:text-[#4a4d5a]"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Pillar & Short Description */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] sm:text-[11px] text-[#717482] font-medium tracking-wide truncate">
                      {brand.pillar}
                    </span>
                    <p className="text-xs sm:text-[13px] text-[#5b5e6d] font-normal leading-relaxed line-clamp-2">
                      {brand.tagline}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Column: Dynamic Brand Card Stage (order-2 on both mobile & desktop) */}
          <div className="w-full order-2 my-2 lg:my-0">
            <div 
              className="w-full h-[490px] sm:h-[500px] lg:h-[640px] rounded-[24px] sm:rounded-[36px] overflow-hidden shadow-2xl relative bg-[#000416] border border-black/10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBrand.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute inset-0 w-full h-full flex flex-col justify-between p-5 sm:p-7 z-10 overflow-hidden bg-[#000416]"
                >
                      {/* Background Artwork */}
                      <div className="absolute inset-0 z-0 overflow-hidden">
                        <Image
                          src={activeBrand.artImage}
                          alt={activeBrand.name}
                          fill
                          priority
                          className="object-cover object-center scale-105 transition-transform duration-700 hover:scale-110"
                        />
                        {/* Deep gradient overlay for crystal clear typography */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#000416] via-[#000416]/70 to-[#000416]/30" />
                        {/* Radial top-right ambient glow */}
                        <div
                          className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl opacity-40 transition-colors duration-500 pointer-events-none"
                          style={{ backgroundColor: activeBrand.accent }}
                        />
                      </div>

                      {/* Card Top: Brand Meta Header */}
                      <div className="flex items-center justify-between gap-3 relative z-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-medium shadow-sm">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: activeBrand.accent }}
                          />
                          <span>{activeBrand.category}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-white/60 font-mono text-xs tracking-wider">
                            {activeBrand.index} / 06
                          </span>
                        </div>
                      </div>

                      {/* Card Bottom: Rich Brand Showcase Content */}
                      <div className="flex flex-col gap-3 sm:gap-4 relative z-10 mt-auto">
                        {/* Brand Title & Logo Row */}
                        <div className="flex flex-col items-start gap-1.5 sm:gap-2.5">
                          <h3
                            className="h-10 sm:h-12 px-4 rounded-xl bg-white flex items-center shadow-lg border"
                            style={{ borderColor: activeBrand.accent }}
                          >
                            <BrandLogo brand={activeBrand} />
                          </h3>
                          <p className="text-xs sm:text-sm text-white/80 font-medium">
                            {activeBrand.pillar}
                          </p>
                        </div>

                        {/* Value Proposition Description */}
                        <p className="text-xs sm:text-sm text-white/85 font-normal leading-relaxed line-clamp-2 sm:line-clamp-3">
                          {activeBrand.description}
                        </p>

                        {/* Problem Catered Highlight Pill */}
                        <div className="p-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 flex items-start gap-2">
                          <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#1CA3BB] shrink-0 mt-0.5">
                            Problem Catered:
                          </span>
                          <span className="text-xs text-white/90 leading-tight">
                            {activeBrand.problemCatered}
                          </span>
                        </div>

                        {/* Key Capabilities Pills */}
                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {activeBrand.highlights.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-white/15 backdrop-blur-md text-white border border-white/20"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Action Link Row & Interactive Nav Dots */}
                        <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/15 mt-1">
                          {activeBrand.linkDisabled ? (
                            <button
                              type="button"
                              disabled
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-xs sm:text-sm bg-white/15 text-white/60 border border-white/15 cursor-not-allowed"
                            >
                              {activeBrand.externalLabel}
                            </button>
                          ) : (
                            <Link
                              href={activeBrand.link}
                              target={activeBrand.link.startsWith("http") ? "_blank" : "_self"}
                              rel={activeBrand.link.startsWith("http") ? "noopener noreferrer" : undefined}
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-xs sm:text-sm transition-all duration-300 shadow-md group/btn"
                              style={{
                                backgroundColor: activeBrand.accent,
                                color: "#ffffff",
                              }}
                            >
                              <span>{activeBrand.externalLabel}</span>
                              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                            </Link>
                          )}

                          {/* Brand Switcher Dots: 01..06 */}
                          <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/10">
                            {SISTER_BRANDS.map((b) => (
                              <button
                                key={b.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveBrandId(b.id);
                                }}
                                title={b.name}
                                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                  activeBrand.id === b.id
                                    ? "w-5 bg-white"
                                    : "w-2 bg-white/40 hover:bg-white/70"
                                }`}
                                aria-label={`Show ${b.name}`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: IDS, SkillGrow, Adlyngo (order-3: 2-column grid on mobile, vertical column on desktop) */}
          <div className="order-3 grid grid-cols-2 lg:flex lg:flex-col gap-3.5 sm:gap-5 lg:gap-6">
            {rightBrands.map((brand) => {
              const isActive = activeBrandId === brand.id;
              return (
                <div
                  key={brand.id}
                  onMouseEnter={() => setActiveBrandId(brand.id)}
                  onClick={() => setActiveBrandId(brand.id)}
                  tabIndex={0}
                  onFocus={() => setActiveBrandId(brand.id)}
                  className={`group relative flex flex-col justify-between lg:min-h-[198px] p-3.5 sm:p-5 lg:p-6 rounded-2xl transition-all duration-300 cursor-pointer border text-left outline-none ${
                    isActive
                      ? "scale-[1.01]"
                      : "bg-white border-[#f0f0f2] hover:border-[#d9d9df] hover:bg-[#fbfbfd]"
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundColor: `${brand.accent}14`,
                          borderColor: brand.accent,
                          boxShadow: `0 0 0 1px ${brand.accent}, 0 12px 32px -8px ${brand.glowColor}`,
                        }
                      : undefined
                  }
                >
                  <div className="flex items-center justify-between gap-2 mb-2 sm:mb-3">
                    {/* Brand logo */}
                    <h3 className="h-11 sm:h-13 flex-1 min-w-0 flex items-center">
                      <BrandLogo brand={brand} />
                    </h3>

                    {/* Brand index & pillar badge */}
                    <div className="flex items-center gap-1">
                      <span className="text-[11px] font-mono font-bold text-[#8f92a1]">
                        {brand.index}
                      </span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 ${
                          isActive ? "text-[#000416] translate-x-0.5" : "text-[#c2c4ce] group-hover:text-[#4a4d5a]"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Pillar & Short Description */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] sm:text-[11px] text-[#717482] font-medium tracking-wide truncate">
                      {brand.pillar}
                    </span>
                    <p className="text-xs sm:text-[13px] text-[#5b5e6d] font-normal leading-relaxed line-clamp-2">
                      {brand.tagline}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
