import React from "react";

export default function About() {
  const pillars = [
    {
      title: "Technology First",
      desc: "We believe scalable code and automated workflows form the backbone of any modern enterprise.",
    },
    {
      title: "Operational Trust",
      desc: "Ensuring regulatory compliance, transparent partnerships, and customer integrity at every touchpoint.",
    },
    {
      title: "Synergistic Scale",
      desc: "Connecting digital pipelines to consumer products and distribution systems for accelerated market growth.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#F4F6FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column Text */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-brand-blue font-semibold uppercase tracking-wider text-sm">
              Corporate Overview — About Credlawn Group
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-brand-navy">
              Systematic Growth. <br />
              Digital-First Execution.
            </h2>
            <p className="text-base text-brand-slate leading-relaxed">
              Credlawn Group is a diversified multi-sector business group. We identify, develop, and scale businesses across high-demand verticals by injecting cutting-edge technology and optimized workflows.
            </p>
            <p className="text-base text-brand-slate leading-relaxed">
              From our dedicated tech development labs to our supply chains, our goal remains uniform: building resilient systems that mitigate manual friction and foster high-velocity growth.
            </p>
          </div>

          {/* Right Column Pillars */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {pillars.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-zinc-200/50 shadow-sm hover:shadow-md transition-shadow duration-200 flex gap-4 items-start"
              >
                {/* Index Circle */}
                <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center font-bold text-sm text-brand-blue shrink-0">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="text-base font-bold text-brand-navy mb-1">
                    {item.title}
                  </h3>
                  <p className="text-zinc-500 text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
