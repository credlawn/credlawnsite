"use client";
import React from "react";

const verticals = [
  {
    icon: (
      <svg className="w-5 h-5 text-[#0072B1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: "Technology & IT",
    desc: "Web & app development, AI systems, and automation infrastructure.",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#0072B1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: "Marketing & Growth",
    desc: "Lead generation, performance ads, database, and market research.",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#0072B1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Financial Services",
    desc: "Credit card & loan facilitation. Dedicated portal launching soon.",
    soon: true,
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#0072B1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "HR & Recruitment",
    desc: "Staffing, talent networks & HR services. Dedicated portal launching soon.",
    soon: true,
  },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-white overflow-hidden pt-20">

      {/* Pure subtle dot grid only — no color blobs */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(0,114,177,0.2) 1.5px, transparent 1.5px)`,
          backgroundSize: "28px 28px",
        }}
      />

      {/* Vector corner decorations */}
      {/* Top Left */}
      <svg className="absolute top-8 left-8 z-0 text-[#0072B1]/20 pointer-events-none" width="60" height="60" fill="none">
        <path d="M0 60 L0 0 L60 0" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="3" fill="currentColor" />
      </svg>

      {/* Top Right */}
      <svg className="absolute top-8 right-8 z-0 text-[#0072B1]/20 pointer-events-none" width="60" height="60" fill="none">
        <path d="M60 60 L60 0 L0 0" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="60" cy="0" r="3" fill="currentColor" />
      </svg>

      {/* Bottom Left */}
      <svg className="absolute bottom-8 left-8 z-0 text-[#0072B1]/15 pointer-events-none" width="60" height="60" fill="none">
        <path d="M0 0 L0 60 L60 60" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="0" cy="60" r="3" fill="currentColor" />
      </svg>

      {/* Bottom Right */}
      <svg className="absolute bottom-8 right-8 z-0 text-[#0072B1]/15 pointer-events-none" width="60" height="60" fill="none">
        <path d="M60 0 L60 60 L0 60" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="3" fill="currentColor" />
      </svg>

      {/* Extra: subtle cross-hair center-left */}
      <svg className="absolute top-1/2 -translate-y-1/2 left-6 z-0 text-[#0072B1]/10 pointer-events-none" width="20" height="20" fill="none">
        <line x1="10" y1="0" x2="10" y2="20" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="10" x2="20" y2="10" stroke="currentColor" strokeWidth="1" />
        <circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1" />
      </svg>

      {/* Extra: subtle cross-hair center-right */}
      <svg className="absolute top-1/3 right-6 z-0 text-[#0072B1]/10 pointer-events-none" width="20" height="20" fill="none">
        <line x1="10" y1="0" x2="10" y2="20" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="10" x2="20" y2="10" stroke="currentColor" strokeWidth="1" />
        <circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center py-20">

        {/* ── LEFT: Copy ── */}
        <div className="flex flex-col items-start gap-8">

          {/* H1 */}
          <h1 className="text-5xl md:text-6xl xl:text-7xl font-black text-[#0D0D0D] leading-[1.06] tracking-tight">
            One group.
            <br />
            <span className="text-[#0072B1]">Four growth</span>
            <br />
            engines.
          </h1>

          {/* Subtext */}
          <p className="text-base md:text-lg text-zinc-500 leading-relaxed max-w-lg font-medium">
            AI-powered technology, high-performance marketing, financial
            products, and recruitment — all built and operated under one
            group.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href="#contact"
              className="bg-[#0072B1] hover:bg-[#005d94] text-white font-bold px-8 py-4 rounded-xl text-sm tracking-wide transition-all duration-200 shadow-lg shadow-[#0072B1]/15 hover:shadow-[#0072B1]/25 hover:-translate-y-px"
            >
              Start a Project →
            </a>
            <a
              href="#technology"
              className="text-zinc-600 hover:text-[#0072B1] font-semibold text-sm transition-colors duration-200 flex items-center gap-1.5 group"
            >
              Explore Services
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

        </div>

        {/* ── RIGHT: 4 Clean Service Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {verticals.map((v, i) => (
            <div
              key={i}
              className="group bg-white border border-zinc-200 hover:border-[#0072B1]/30 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:shadow-[#0072B1]/5 hover:-translate-y-0.5 transition-all duration-300 flex flex-col gap-4"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-[#0072B1]/6 flex items-center justify-center group-hover:bg-[#0072B1]/10 transition-colors duration-300">
                {v.icon}
              </div>

              {/* Text */}
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <h3 className="text-[15px] font-bold text-zinc-900">{v.title}</h3>
                  {v.soon && (
                    <span className="text-[9px] font-bold text-[#0072B1] bg-[#0072B1]/8 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Soon
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-zinc-500 leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
