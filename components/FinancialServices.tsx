import React from "react";

export default function FinancialServices() {
  const services = [
    {
      title: "Credit Card Loan Facilitation",
      desc: "Streamlined connection matching credit card holders with verified banking partners for unsecured cash credit and restructuring options.",
      features: ["Verified banking partners", "Instant digital eligibility pre-check", "Transparent interest options", "Zero collateral facilitation"],
    },
    {
      title: "Financial Assistance Services",
      desc: "Personalized corporate finance consultancies and structural assistance channels helping retail businesses access capital lines.",
      features: ["Flexible capital access lines", "Customized corporate advisory", "Fast documentation support", "Compliance-backed structures"],
    },
  ];

  return (
    <section id="financial" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-16 text-center max-w-2xl mx-auto">
          <span className="text-brand-blue font-semibold uppercase tracking-wider text-sm">
            Credit & Advisory — Financial Services
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-brand-navy">
            Secured Facilitation, High Trust.
          </h2>
          <p className="text-base text-brand-slate leading-relaxed">
            Credlawn Group offers robust liaison platforms, partnering with leading banking channels to facilitate clean credit products and financial structuring assistance.
          </p>
        </div>

        {/* Financial Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-zinc-50 border border-zinc-200/50 hover:border-brand-blue/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Visual Icon */}
                <div className="w-12 h-12 rounded-xl bg-brand-blue/5 flex items-center justify-center mb-6">
                  {idx === 0 ? (
                    <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  )}
                </div>

                <h3 className="text-xl font-bold text-brand-navy mb-3">
                  {item.title}
                </h3>
                <p className="text-brand-slate text-sm leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              {/* Bullet Features */}
              <div className="border-t border-zinc-200 pt-5">
                <ul className="flex flex-col gap-2.5">
                  {item.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 text-xs font-semibold text-brand-navy/85">
                      <svg className="w-4 h-4 text-brand-green shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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

        {/* Strict Compliance Footnote */}
        <div className="mt-12 text-center max-w-3xl mx-auto">
          <p className="text-xs text-brand-slate/85 leading-relaxed bg-zinc-100/70 border border-zinc-200/50 py-3.5 px-6 rounded-2xl">
            <strong>Regulatory Disclaimer:</strong> Credlawn Group operates purely as a technology facilitator and financial lead coordinator. 
            All loans, restructuring services, and credit terms are governed directly and exclusively by partner NBFCs and licensed banking institutions in accordance with regulatory laws.
          </p>
        </div>
      </div>
    </section>
  );
}
