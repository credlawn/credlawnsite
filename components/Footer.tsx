import React from "react";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy border-t border-white/5 text-zinc-400 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
        {/* Brand Information */}
        <div className="md:col-span-5 flex flex-col gap-5 items-start">
          <Logo className="w-[110px] h-[26px] text-white" />
          <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
            Credlawn Group operates as a technology-first business group across digital solutions, consumer brands, logistics distribution, and financial services.
          </p>
        </div>

        {/* Links: Services */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-white">Business Verticals</span>
          <ul className="flex flex-col gap-2.5 text-xs font-medium">
            <li>
              <a href="#technology" className="hover:text-white transition-colors">Technology & App Development</a>
            </li>
            <li>
              <a href="#brands" className="hover:text-white transition-colors">Consumer Brands (ME Bike, Oxeeo)</a>
            </li>
            <li>
              <a href="#distribution" className="hover:text-white transition-colors">Electronics Supply Chains</a>
            </li>
            <li>
              <a href="#financial" className="hover:text-white transition-colors">Financial Lead Facilitation</a>
            </li>
          </ul>
        </div>

        {/* Links: Company */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-white">Company</span>
          <ul className="flex flex-col gap-2.5 text-xs font-medium">
            <li>
              <a href="#about" className="hover:text-white transition-colors">About Us</a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white transition-colors">Partner With Us</a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white transition-colors">Contact Relations</a>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-white">Connect</span>
          <ul className="flex flex-col gap-2.5 text-xs font-medium">
            <li>
              <a href="mailto:info@credlawn.com" className="hover:text-white transition-colors">info@credlawn.com</a>
            </li>
            <li>
              <a href="https://wa.me/919752146314" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                WhatsApp Chat
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-500 font-medium">
        <span>
          &copy; {currentYear} Credlawn Group. All rights reserved.
        </span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
