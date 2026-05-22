import React from "react";

export default function TechSolutions() {
  const solutions = [
    {
      icon: (
        <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "AI Lead Gen & Marketing Automation",
      badge: "Automated Growth Pipelines",
      desc: "Supercharging business acquisition using predictive AI modeling, real-time prospect enrichment, and automated multi-channel marketing campaigns designed to convert cold leads at scale.",
      features: ["AI prospect matching", "Data enrichment APIs", "Automated email sequences", "Predictive conversion scoring"],
    },
    {
      icon: (
        <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Enterprise Operations & Workflow Automation",
      badge: "Process Transformation",
      desc: "Eliminating human error and scaling operations with automated workflow engines, robotic process automation (RPA), and seamless API integrations across your enterprise apps.",
      features: ["Custom ERP & API setups", "Robotic process automation", "Slack & WhatsApp integrations", "Automated marketing reports"],
    },
    {
      icon: (
        <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      title: "Performance App Architecture (Web & Mobile)",
      badge: "Scalable Infrastructure",
      desc: "Architecting high-performance web systems and native iOS/Android mobile apps built on robust, secure cloud structures engineered to handle millions of requests.",
      features: ["Next.js & React Native", "Cloud-native databases", "Offline-first data sync", "Premium conversion-driven UI"],
    },
    {
      icon: (
        <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Marketing Technology & Custom CRM Systems",
      badge: "Conversion Systems",
      desc: "Building proprietary marketing platforms and bespoke customer databases that centralize pipeline tracking, automate customer follow-ups, and measure exact ROI.",
      features: ["Custom client databases", "Attribution tracking panels", "Automated drip sequence engines", "Custom sales pipelines"],
    },
  ];

  return (
    <section id="technology" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative backdrop glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-16 max-w-3xl">
          <span className="text-brand-blue font-semibold uppercase tracking-wider text-sm">
            Core Vertical — Technology &amp; Digital Solutions
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-brand-navy">
            Architecting next-generation digital ecosystems.
          </h2>
          <p className="text-lg text-brand-slate leading-relaxed">
            Technology is the core engine behind Credlawn Group. 
            We engineer high-performance web networks, deploy custom AI pipelines, and implement workflow automation systems that optimize operations and accelerate growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.map((item, idx) => (
            <div
              key={idx}
              className="group p-8 md:p-10 rounded-3xl bg-zinc-50 hover:bg-white border border-zinc-100 hover:border-brand-blue/20 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-brand-blue/5 relative overflow-hidden flex flex-col justify-between"
            >
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-brand-blue/5 to-transparent rounded-tr-3xl transition-opacity duration-300 opacity-0 group-hover:opacity-100" />
              
              <div>
                {/* Icon Box */}
                <div className="w-14 h-14 rounded-2xl bg-brand-blue/5 flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                  <div className="group-hover:scale-110 transition-transform duration-300 group-hover:text-white">
                    {React.cloneElement(item.icon, {
                      className: "w-7 h-7 text-brand-blue group-hover:text-white transition-colors"
                    })}
                  </div>
                </div>

                {/* Badges & Titles */}
                <div className="flex flex-col gap-1.5 mb-4">
                  <span className="text-brand-blue text-xs font-semibold uppercase tracking-wide">
                    {item.badge}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-brand-navy">
                    {item.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-brand-slate text-sm leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              {/* Sub features bullet list */}
              <div className="border-t border-zinc-200/55 pt-6 mt-2">
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {item.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 text-xs font-medium text-brand-navy/80">
                      <svg className="w-3.5 h-3.5 text-brand-green shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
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
