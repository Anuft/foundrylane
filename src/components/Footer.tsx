"use client";

import { siteConfig } from "@/config/site";
import { ArrowUpRight } from "lucide-react";

export default function Footer({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <footer className="relative bg-[#05080E] text-ivory border-t border-gold/20 py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-gold/10">
          {/* Brand */}
          <div className="flex items-center space-x-3.5">
            <div className="w-7 h-7 rounded-sm border border-gold/40 bg-midnight-surface flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-gold stroke-current fill-none stroke-[1.5]">
                <polygon points="5,7 19,7 21,17 3,17" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
            </div>
            <div>
              <span className="font-heading font-bold text-base tracking-wider text-ivory block">
                {siteConfig.name}
              </span>
              <span className="font-serif italic text-xs text-gold-light">
                {siteConfig.tagline}
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap items-center gap-6">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs uppercase tracking-widest text-ivory/70 hover:text-gold transition-colors font-sans"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <button
            onClick={onOpenBooking}
            data-cursor="BOOK"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-sm border border-gold/60 bg-gold/10 text-gold text-xs uppercase tracking-widest font-semibold hover:bg-gold hover:text-midnight transition-all duration-300"
          >
            <span>Book a Call</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-caption gap-3">
          <div className="flex items-center space-x-3">
            <span>© {new Date().getFullYear()} {siteConfig.name}</span>
            <span>·</span>
            <span className="text-gold/75">Quiet Authority</span>
          </div>
          <div className="flex items-center space-x-5 text-[10px] font-mono tracking-widest uppercase">
            <span>London</span>
            <span>New York</span>
            <span>San Francisco</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
