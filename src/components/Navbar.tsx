"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowUpRight, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-midnight/90 backdrop-blur-md border-b border-gold/15 shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Logo & Monogram */}
          <Link
            href="#hero"
            className="group flex items-center space-x-3.5 focus:outline-none"
            data-cursor="FORGE"
          >
            {/* Geometric Gold Ingot Crest */}
            <div className="relative w-8 h-8 rounded border border-gold/40 bg-midnight-surface flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:border-gold">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-gold stroke-current fill-none stroke-[1.5]">
                <polygon points="5,7 19,7 21,17 3,17" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
              <div className="absolute inset-0 rounded bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
            </div>

            <div className="flex flex-col">
              <span className="font-heading font-bold text-base md:text-lg tracking-wider text-ivory group-hover:text-gold transition-colors duration-200">
                THE FOUNDRY LANE
              </span>
              <span className="text-[9px] tracking-[0.25em] text-gold/70 uppercase font-sans font-medium -mt-1">
                FORGED FOR FOUNDERS
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-8">
            {siteConfig.navigation.slice(1).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative text-sm tracking-wider uppercase text-ivory/80 hover:text-gold transition-colors duration-200 font-sans py-1 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Action: Book a Call */}
          <div className="hidden md:flex items-center space-x-5">
            <button
              onClick={onOpenBooking}
              data-cursor="BOOK"
              className="relative group overflow-hidden px-5 py-2.5 rounded-sm border border-gold/60 bg-gradient-to-b from-midnight-surface to-midnight text-ivory text-xs tracking-[0.18em] uppercase font-medium hover:border-gold transition-all duration-300 shadow-gold-sm hover:shadow-gold-md"
            >
              {/* Molten ripple shine layer */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-gold/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
              
              <span className="relative flex items-center space-x-2 text-ivory group-hover:text-gold-light transition-colors duration-200">
                <span>Book a Call</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-ivory hover:text-gold p-2 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-midnight-dark/95 border-b border-gold/20 px-6 py-6 backdrop-blur-xl">
            <nav className="flex flex-col space-y-4">
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base tracking-widest uppercase text-ivory/90 hover:text-gold py-2 border-b border-white/5 font-sans"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-3 rounded-sm border border-gold bg-gold/10 text-gold text-xs tracking-widest uppercase font-semibold text-center hover:bg-gold hover:text-midnight transition-colors"
                >
                  Book a Call
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
