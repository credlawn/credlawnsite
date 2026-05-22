import React from "react";

export default function ConsumerBrands() {
  const brands = [
    {
      name: "ME BIKE",
      category: "Automotive & Electric Mobility",
      logoChar: "M",
      tagline: "High-performance smart electric two-wheelers.",
      description: "ME Bike manufactures robust, eco-conscious electric bikes designed for the future of urban commute. Building custom hardware backed by proprietary digital tracking technology.",
      ctaText: "Visit mebikeindia.com",
      url: "https://mebikeindia.com",
      colorClass: "hover:border-brand-blue/30 hover:shadow-brand-blue/5",
      accentBg: "bg-brand-blue/5 text-brand-blue",
    },
    {
      name: "OXEEO",
      category: "Cosmetics & Skincare",
      logoChar: "O",
      tagline: "Premium beauty and dermatological consumer products.",
      description: "Oxeeo delivers scientifically formulated skincare and cosmetics. High-grade ingredients combined with eco-friendly modern packaging aesthetics for premium global retail markets.",
      ctaText: "Visit mannsinternation.com",
      url: "https://mannsinternation.com",
      colorClass: "hover:border-brand-green/30 hover:shadow-brand-green/5",
      accentBg: "bg-brand-green/5 text-brand-green",
    },
    {
      name: "LIFESTYLE PRODUCTS",
      category: "Consumer Electronics & Goods",
      logoChar: "+",
      tagline: "Emerging consumer brands coming soon.",
      description: "Credlawn Group continues to invest in scaling lifestyle brands. Our core tech infrastructure acts as a springboard to rapidly scale logistics, distribution, and global sales channels.",
      ctaText: "Portfolio Expansion",
      url: null,
      colorClass: "opacity-75 hover:opacity-100 hover:border-zinc-300",
      accentBg: "bg-zinc-200/50 text-zinc-600",
    },
  ];

  return (
    <section id="brands" className="py-24 bg-[#F4F6FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col gap-4 mb-16 text-center max-w-2xl mx-auto">
          <span className="text-brand-blue font-semibold uppercase tracking-wider text-sm">
            Consumer Brands Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-brand-navy">
            Sister Companies & Brands
          </h2>
          <p className="text-base text-brand-slate leading-relaxed">
            Credlawn Group operates as the foundational parent company for specialized retail brands, providing digital infrastructure, capital support, and operational intelligence.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {brands.map((brand, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-3xl border border-zinc-200/60 p-8 shadow-sm transition-all duration-300 flex flex-col justify-between ${brand.colorClass}`}
            >
              <div>
                {/* Brand Visual Indicator */}
                <div className="flex items-center justify-between mb-8">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl ${brand.accentBg}`}>
                    {brand.logoChar}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-zinc-100 text-zinc-600 border border-zinc-200/50">
                    {brand.category}
                  </span>
                </div>

                {/* Brand Name & Tagline */}
                <div className="flex flex-col gap-2 mb-4">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                    Credlawn Group Brand
                  </span>
                  <h3 className="text-2xl font-extrabold text-brand-navy tracking-tight">
                    {brand.name}
                  </h3>
                  <p className="text-sm font-semibold text-brand-navy/90 leading-snug">
                    {brand.tagline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-brand-slate text-sm leading-relaxed mb-8">
                  {brand.description}
                </p>
              </div>

              {/* Action Button */}
              <div>
                {brand.url ? (
                  <a
                    href={brand.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-blue text-white text-sm font-semibold py-3 rounded-xl transition-all duration-200 shadow-sm"
                  >
                    {brand.ctaText}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                ) : (
                  <div className="w-full inline-flex items-center justify-center gap-2 bg-zinc-100 text-zinc-500 text-sm font-semibold py-3 rounded-xl cursor-default">
                    {brand.ctaText}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
