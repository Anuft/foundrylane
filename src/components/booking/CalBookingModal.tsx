"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { triggerEmberBurst } from "./EmberBurst";
import StrategySlotPicker from "./StrategySlotPicker";
import Cal, { getCalApi } from "@calcom/embed-react";
import { X, Calendar, Clock, ShieldCheck, ExternalLink } from "lucide-react";

interface CalBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CalBookingModal({ isOpen, onClose }: CalBookingModalProps) {
  const isPlaceholderCal = siteConfig.booking.calLink.includes("YOUR-USERNAME");
  const calLinkPath = siteConfig.booking.calLink
    .replace("https://cal.com/", "")
    .replace("http://cal.com/", "");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || isPlaceholderCal) return;

    (async function () {
      try {
        const cal = await getCalApi();
        cal("on", {
          action: "bookingSuccessful",
          callback: () => {
            triggerEmberBurst();
          },
        });
      } catch (e) {
        console.warn("Modal Cal API warning:", e);
      }
    })();
  }, [isOpen, isPlaceholderCal]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-midnight-dark/85 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Book Your Brand Strategy Call"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl bg-midnight border border-gold/40 rounded-sm shadow-2xl overflow-hidden my-auto"
          >
            {/* Header */}
            <div className="px-6 py-4 bg-midnight-surface border-b border-gold/20 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-sm bg-midnight border border-gold/30 text-gold">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-base sm:text-lg text-ivory">
                    Book Your Brand Strategy Call
                  </h3>
                  <div className="flex items-center space-x-3 text-xs text-slate-caption">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-gold/70" />
                      <span>{siteConfig.booking.duration}</span>
                    </span>
                    <span>·</span>
                    <span className="flex items-center space-x-1">
                      <ShieldCheck className="w-3 h-3 text-gold/70" />
                      <span>Confidential</span>
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full text-ivory/60 hover:text-gold hover:bg-gold/10 transition-colors focus:outline-none"
                aria-label="Close booking modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            {!isPlaceholderCal ? (
              <div className="p-3 bg-midnight/90 min-h-[480px]">
                <Cal
                  calLink={calLinkPath}
                  style={{ width: "100%", height: "480px", overflow: "auto" }}
                  config={{ layout: "month_view", theme: "dark" }}
                />
              </div>
            ) : (
              <StrategySlotPicker variant="modal" />
            )}

            {/* Footer */}
            <div className="px-6 py-3 bg-midnight-dark border-t border-gold/15 flex items-center justify-between text-xs text-slate-caption">
              <span>{siteConfig.hero.underCta}</span>
              <a
                href={isPlaceholderCal ? `mailto:${siteConfig.booking.contactEmail}` : siteConfig.booking.calLink}
                target={isPlaceholderCal ? undefined : "_blank"}
                rel={isPlaceholderCal ? undefined : "noopener noreferrer"}
                className="text-gold/80 hover:text-gold flex items-center space-x-1"
              >
                <span>{isPlaceholderCal ? siteConfig.booking.contactEmail : "Direct Cal Link"}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
