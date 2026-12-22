"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Share2, Check, Copy, Twitter, Linkedin, ArrowRight, BookOpen } from "lucide-react";

// Neurex Clock Icon
function ClockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0">
      <path
        d="M12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2ZM12 20C16.42 20 20 16.42 20 12C20 7.58 16.42 4 12 4C7.58 4 4 7.58 4 12C4 16.42 7.58 20 12 20ZM15.5355 7.05025L16.9497 8.46447L12 13.4142L10.5858 12L15.5355 7.05025Z"
        fill="#000416"
      />
    </svg>
  );
}

export default function BlogPostDetail({ post, relatedPosts = [] }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const shareOnTwitter = () => {
    if (typeof window !== "undefined") {
      const url = encodeURIComponent(window.location.href);
      const text = encodeURIComponent(`${post.title} — via CyberShield Technologies`);
      window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, "_blank");
    }
  };

  const shareOnLinkedIn = () => {
    if (typeof window !== "undefined") {
      const url = encodeURIComponent(window.location.href);
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "_blank");
    }
  };

  return (
    <div className="w-full bg-white text-[#000416] overflow-x-hidden min-h-screen">
      
      {/* 1. TOP HEADER & BREADCRUMBS */}
      <section className="pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-12 bg-gradient-to-b from-[#f7f7f8] to-white border-b border-[#ebebeb]/60">
        <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-10">
          
          {/* Breadcrumb Navigation */}
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#797a7c] mb-6">
            <Link href="/" className="hover:text-[#000416] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#000416] transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-[#000416] font-medium truncate max-w-[280px] sm:max-w-[450px]">
              {post.category || "Article"}
            </span>
          </div>

          {/* Back button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#4A4D5A] hover:text-[#000416] transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to all articles</span>
          </Link>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {post.tags && post.tags.map((tag, idx) => (
              <span
                key={idx}
                style={{ backgroundColor: tag.bg || "#edecff", color: tag.color || "#4538ff" }}
                className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider"
              >
                {tag.text}
              </span>
            ))}
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-medium leading-[1.18] lg:leading-[60px] tracking-[-1.2px] lg:tracking-[-1.6px] text-[#000416] max-w-[1020px] mb-6">
            {post.title}
          </h1>

          {/* Subtitle / Excerpt */}
          {post.subtitle && (
            <p className="text-base sm:text-lg lg:text-xl text-[#4A4D5A] font-normal leading-relaxed max-w-[900px] mb-8">
              {post.subtitle}
            </p>
          )}

          {/* Author & Publication Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#ebebeb]">
            {/* Author */}
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-[10px] overflow-hidden shrink-0 border border-black/5 bg-[#f0f0f2]">
                <img
                  src={post.author?.avatar || "https://cdn.prod.website-files.com/68e65290d37baec8f182d5fc/68e65cdde54a388986331134_f5ea9148e40d1c93c3c447aa4f6993b92a86c0b6.webp"}
                  alt={post.author?.name || "Author"}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-sm sm:text-base font-medium text-[#000416]">
                  {post.author?.name || "CyberShield Research"}
                </span>
                <span className="text-xs sm:text-sm text-[#797a7c]">
                  {post.author?.role || "Editorial Team"}
                </span>
              </div>
            </div>

            {/* Read Time & Date & Share */}
            <div className="flex items-center gap-4 sm:gap-6 text-sm text-[#4A4D5A]">
              {post.date && (
                <span className="hidden sm:inline font-normal text-[#797a7c]">
                  {post.date}
                </span>
              )}
              
              <div className="flex items-center gap-2 text-[#000416]">
                <ClockIcon />
                <span className="font-medium whitespace-nowrap">{post.readTime}</span>
              </div>

              {/* Share icons */}
              <div className="flex items-center gap-1.5 pl-3 border-l border-[#ebebeb]">
                <button
                  onClick={handleCopyLink}
                  aria-label="Copy link"
                  title="Copy link"
                  className="w-9 h-9 rounded-full bg-white hover:bg-[#edecff] text-[#000416] hover:text-[#4538ff] border border-[#ebebeb] flex items-center justify-center transition-colors relative"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
                <button
                  onClick={shareOnTwitter}
                  aria-label="Share on X / Twitter"
                  title="Share on X"
                  className="w-9 h-9 rounded-full bg-white hover:bg-[#edecff] text-[#000416] hover:text-[#4538ff] border border-[#ebebeb] flex items-center justify-center transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </button>
                <button
                  onClick={shareOnLinkedIn}
                  aria-label="Share on LinkedIn"
                  title="Share on LinkedIn"
                  className="w-9 h-9 rounded-full bg-white hover:bg-[#edecff] text-[#000416] hover:text-[#4538ff] border border-[#ebebeb] flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. HERO FEATURE IMAGE */}
      <section className="w-full pt-8 pb-12 sm:pb-16">
        <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="w-full h-[320px] sm:h-[440px] lg:h-[540px] rounded-[24px] sm:rounded-[36px] overflow-hidden relative border border-black/5 bg-[#f0f0f2] shadow-sm">
            <img
              src={post.image}
              alt={post.imageAlt || post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. MAIN ARTICLE BODY + STICKY SIDEBAR */}
      <section className="w-full pb-20 sm:pb-28">
        <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* LEFT / CENTER: Article Body (Cols 1-8) */}
            <article className="lg:col-span-8 flex flex-col gap-10">
              
              {/* Key Takeaways Callout Box */}
              {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                <div className="bg-[#f7f7f8] border border-[#e8ebf5] rounded-[24px] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2.5 text-[#4538ff]">
                    <BookOpen className="w-5 h-5 shrink-0" />
                    <h2 className="text-lg font-semibold tracking-tight text-[#000416]">
                      Key Executive Takeaways
                    </h2>
                  </div>
                  <ul className="space-y-3 pt-1">
                    {post.keyTakeaways.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#4A4D5A]">
                        <span className="w-5 h-5 rounded-full bg-[#edecff] text-[#4538ff] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                          ✓
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Main Content Sections */}
              {post.sections && post.sections.map((section, idx) => (
                <div key={idx} id={section.id} className="scroll-mt-32 space-y-5">
                  <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#000416] pt-2">
                    {section.heading}
                  </h2>

                  {section.paragraphs && section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-base sm:text-lg text-[#4A4D5A] leading-[1.75] font-normal">
                      {p}
                    </p>
                  ))}

                  {/* Optional Callout Quote */}
                  {section.quote && (
                    <div className="my-6 pl-6 sm:pl-8 border-l-4 border-[#4538ff] bg-[#f7f7f8] rounded-r-[20px] py-5 pr-6 sm:pr-8">
                      <p className="text-lg sm:text-xl font-medium text-[#000416] italic leading-snug">
                        “{section.quote}”
                      </p>
                    </div>
                  )}

                  {/* Optional Checklist */}
                  {section.checklist && (
                    <div className="my-4 bg-white border border-[#ebebeb] rounded-[20px] p-5 sm:p-6 space-y-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#797a7c]">
                        Action Checklist
                      </h3>
                      <ul className="space-y-2.5">
                        {section.checklist.map((c, cIdx) => (
                          <li key={cIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-[#4A4D5A]">
                            <span className="w-2 h-2 rounded-full bg-[#4538ff] shrink-0 mt-2" />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}

              {/* Bottom Author Spotlight Card */}
              <div className="mt-8 p-6 sm:p-8 rounded-[28px] bg-[#f7f7f8] border border-[#ebebeb] flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[16px] overflow-hidden shrink-0 border border-black/5 bg-white">
                  <img
                    src={post.author?.avatar || "https://cdn.prod.website-files.com/68e65290d37baec8f182d5fc/68e65cdde54a388986331134_f5ea9148e40d1c93c3c447aa4f6993b92a86c0b6.webp"}
                    alt={post.author?.name || "Author"}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2 text-center sm:text-left">
                  <div className="inline-block px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wide bg-[#edecff] text-[#4538ff]">
                    Author Spotlight
                  </div>
                  <h3 className="text-xl font-medium text-[#000416]">
                    {post.author?.name || "Darlene Robertson"}
                  </h3>
                  <p className="text-sm text-[#797a7c] font-normal">
                    {post.author?.role || "Marketing Coordinator & Digital Practice Lead"}
                  </p>
                  <p className="text-sm text-[#4A4D5A] leading-relaxed pt-1">
                    {post.author?.bio || "Researching, validating, and sharing proven architectural patterns across AI, cloud infrastructure, and enterprise modern digital platforms at CyberShield Technologies."}
                  </p>
                </div>
              </div>

              {/* Share Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#ebebeb]">
                <span className="text-sm font-medium text-[#000416]">
                  Enjoyed this article? Share with your network:
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyLink}
                    className="px-4 py-2 rounded-full border border-[#ebebeb] text-xs font-medium hover:bg-[#edecff] hover:text-[#4538ff] transition-colors flex items-center gap-1.5"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Link Copied!" : "Copy Link"}</span>
                  </button>
                  <button
                    onClick={shareOnTwitter}
                    className="px-4 py-2 rounded-full border border-[#ebebeb] text-xs font-medium hover:bg-[#edecff] hover:text-[#4538ff] transition-colors flex items-center gap-1.5"
                  >
                    <Twitter className="w-3.5 h-3.5" />
                    <span>Share on X</span>
                  </button>
                  <button
                    onClick={shareOnLinkedIn}
                    className="px-4 py-2 rounded-full border border-[#ebebeb] text-xs font-medium hover:bg-[#edecff] hover:text-[#4538ff] transition-colors flex items-center gap-1.5"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </button>
                </div>
              </div>

            </article>

            {/* RIGHT: Sticky Sidebar (Cols 9-12) */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
              
              {/* Table of Contents */}
              {post.tableOfContents && post.tableOfContents.length > 0 && (
                <div className="bg-[#f7f7f8] rounded-[24px] p-6 border border-[#ebebeb]">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#797a7c] mb-4">
                    Table of Contents
                  </h3>
                  <nav className="flex flex-col space-y-2.5">
                    {post.tableOfContents.map((item, idx) => (
                      <a
                        key={idx}
                        href={`#${item.id}`}
                        className="text-sm text-[#4A4D5A] hover:text-[#4538ff] transition-colors leading-snug line-clamp-1 py-1"
                      >
                        {item.title}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* Consultation / Work With Us Card */}
              <div className="bg-[#000416] text-white rounded-[24px] p-6 sm:p-7 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-white/10 text-white">
                  CyberShield Studio
                </span>
                <h3 className="text-xl sm:text-2xl font-medium tracking-tight leading-snug">
                  Build scalable software with our engineering pods.
                </h3>
                <p className="text-xs sm:text-sm text-[#a3a6b4] leading-relaxed">
                  We engineer AI pipelines, cloud infrastructure, and custom high-converting web applications that compound in enterprise value.
                </p>
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-white text-[#000416] font-medium text-sm hover:bg-[#edecff] transition-colors group"
                  >
                    <span>Schedule Consultation</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Sister Brands Network Pill */}
              <div className="bg-[#f7f7f8] rounded-[24px] p-6 border border-[#ebebeb] space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#797a7c]">
                  CyberShield Ecosystem
                </h3>
                <p className="text-xs text-[#4A4D5A] leading-relaxed">
                  Powering enterprise operations through PhonoTell (Voice AI), Converro (Workflow CRM), PhonoVoice (AI Calling Agent), and Adlyngo (Growth Media).
                </p>
                <Link
                  href="/ecosystem"
                  className="text-xs font-medium text-[#4538ff] hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore Sister Brands</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

            </aside>

          </div>
        </div>
      </section>

      {/* 4. RELATED ARTICLES SECTION */}
      {relatedPosts && relatedPosts.length > 0 && (
        <section className="w-full py-16 sm:py-20 lg:py-24 bg-[#f7f7f8] border-t border-[#ebebeb]">
          <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-10">
            
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#4538ff]">
                  Continue Reading
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-[#000416] mt-1">
                  Related Articles & Insights
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#000416] hover:text-[#4538ff] transition-colors"
              >
                <span>View all articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {relatedPosts.slice(0, 3).map((article) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="group block"
                >
                  <div className="bg-white border border-[#ebebeb] rounded-[28px] overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,4,22,0.08)] flex flex-col h-full">
                    
                    {/* Image */}
                    <div className="w-full h-[220px] rounded-t-[28px] overflow-hidden relative bg-[#f0f0f2]">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                      <div className="space-y-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#4538ff]">
                          {article.category || "Insight"}
                        </span>
                        <h3 className="text-lg font-medium leading-[26px] tracking-[-0.3px] text-[#000416] group-hover:text-[#4538ff] transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[#797a7c] pt-3 border-t border-[#ebebeb]/80">
                        <span>{article.author?.name || "CyberShield"}</span>
                        <span>{article.readTime}</span>
                      </div>
                    </div>

                  </div>
                </Link>
              ))}
            </div>

          </div>
        </section>
      )}

    </div>
  );
}
