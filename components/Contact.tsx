"use client";

import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="py-24 bg-brand-navy text-white relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column Information */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-brand-sky font-semibold uppercase tracking-wider text-sm">
                Get in Touch — Contact Us
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Let&apos;s build together.
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Connect with Credlawn Group for corporate partnerships, B2B wholesale distribution inquiries, technology consultancies, or group relations.
              </p>
            </div>

            {/* Quick Contact Options */}
            <div className="flex flex-col gap-6">
              {/* Business Email */}
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-brand-sky/15 flex items-center justify-center text-brand-sky shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs text-zinc-400 font-medium block">Official Business Inquiry</span>
                  <a href="mailto:info@credlawn.com" className="text-sm font-bold text-white hover:text-brand-sky transition-colors">
                    info@credlawn.com
                  </a>
                </div>
              </div>

              {/* WhatsApp Option */}
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-[#25D366]/15 flex items-center justify-center text-[#25D366] shrink-0">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.761.46 3.475 1.332 4.988l-1.332 5.024 5.158-1.332c1.475.805 3.125 1.32 4.83 1.32 5.506 0 9.988-4.482 9.988-9.988C22 6.482 17.518 2 12.012 2zm0 18.294c-1.572 0-3.111-.424-4.475-1.222l-.324-.194-3.32.86.877-3.232-.213-.338c-.852-1.36-1.3-2.924-1.3-4.542 0-4.567 3.722-8.29 8.29-8.29 2.213 0 4.293.86 5.86 2.427 1.567 1.567 2.427 3.647 2.427 5.86 0 4.57-3.725 8.293-8.297 8.293z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs text-zinc-400 font-medium block">Direct WhatsApp Chat</span>
                  <a
                    href="https://wa.me/919752146314"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-[#25D366] transition-colors mt-0.5"
                  >
                    +91 97521 46314
                    <span className="inline-block w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Contact Form */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 p-8 md:p-10 rounded-3xl w-full">
            {isSubmitted ? (
              <div className="flex flex-col items-center text-center py-12 px-6 gap-6 animate-fade-in-up">
                <div className="w-16 h-16 rounded-full bg-brand-green/20 flex items-center justify-center text-brand-green">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-bold text-white">Thank you, {formData.name}!</h3>
                  <p className="text-sm text-zinc-400 max-w-sm">
                    Your inquiry has been logged successfully. Our corporate relations desk will reach out to you at <strong className="text-white">{formData.email}</strong> shortly.
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="bg-white/10 hover:bg-white/15 text-white text-xs font-semibold py-2.5 px-6 rounded-xl transition-colors border border-white/5 mt-4"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-brand-sky focus:bg-white/10 text-white outline-none transition-all text-sm"
                    placeholder="Enter name"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-brand-sky focus:bg-white/10 text-white outline-none transition-all text-sm"
                    placeholder="name@company.com"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-brand-sky focus:bg-white/10 text-white outline-none transition-all text-sm resize-none"
                    placeholder="Describe how we can partner..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand-blue hover:bg-brand-blue/90 disabled:bg-zinc-700 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-brand-blue/20 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Processing...
                    </>
                  ) : (
                    "Submit Inquiry"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
