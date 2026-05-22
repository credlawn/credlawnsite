import React from "react";

export default function Distribution() {
  const features = [
    {
      title: "Mobile Devices & Accessories",
      desc: "Pan-India distribution networks supplying handsets, high-performance peripherals, and lifestyle mobile accessories to major retail outlets.",
      points: ["Tier-1 brand direct partnerships", "Express logistics and hub networks", "Automated inventory management", "Secure bulk packaging protocols"],
    },
    {
      title: "Supply Chain & Logistics",
      desc: "Robust logistics infrastructure optimized for B2B electronics distribution. Managing end-to-end customs clearing, warehousing, and door delivery routes.",
      points: ["Smart customs clearance", "Climate-controlled warehouses", "SLA-backed dispatch schedules", "Real-time shipment dashboard tracking"],
    },
  ];

  return (
    <section id="distribution" className="py-24 bg-brand-navy text-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-16 max-w-3xl">
          <span className="text-brand-sky font-semibold uppercase tracking-wider text-sm">
            Operational Reach — Electronics Distribution
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Streamlining global electronics supply chains.
          </h2>
          <p className="text-base text-zinc-400 leading-relaxed">
            Credlawn Group operates high-volume B2B electronics distribution systems, linking tier-1 manufacturer plants to wholesale markets and retail platforms.
          </p>
        </div>

        {/* Distribution Channels Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="p-8 md:p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-brand-sky/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Visual Accent Icon */}
                <div className="w-12 h-12 rounded-xl bg-brand-sky/10 flex items-center justify-center mb-6">
                  {idx === 0 ? (
                    <svg className="w-6 h-6 text-brand-sky" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 text-brand-sky" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                  {item.desc}
                </p>
              </div>

              {/* Bullet Points */}
              <div className="border-t border-white/10 pt-6">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {item.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-xs text-zinc-300 font-medium">
                      <svg className="w-4 h-4 text-brand-sky shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
