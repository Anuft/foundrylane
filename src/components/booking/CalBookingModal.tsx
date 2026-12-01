"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { triggerEmberBurst } from "./EmberBurst";
import Cal, { getCalApi } from "@calcom/embed-react";
import { X, Calendar, Clock, ShieldCheck, ExternalLink, Check } from "lucide-react";

interface CalBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PREVIEW_DAYS = ["Tue, Oct 13", "Wed, Oct 14", "Thu, Oct 15"];
const PREVIEW_TIMES = ["10:00 AM", "1:30 PM", "4:00 PM"];

export default function CalBookingModal({ isOpen, onClose }: CalBookingModalProps) {
  const [selectedDay, setSelectedDay] = useState(PREVIEW_DAYS[0]);
  const [selectedTime, setSelectedTime] = useState(PREVIEW_TIMES[1]);
  const [confirmed, setConfirmed] = useState(false);

  const isPlaceholderCal = siteConfig.booking.calLink.includes("YOUR-USERNAME");
  const calLinkPath = siteConfig.booking.calLink
    .replace("https://cal.com/", "")
    .replace("http://cal.com/", "");

  useEffect(() => {
    if (!isOpen || isPlaceholderCal) return;

    (async function () {
      try {
        const cal = await getCalApi();
        cal("on", {
          action: "bookingSuccessful",
          callback: () => {
            setConfirmed(true);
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
              <div className="p-8 bg-midnight/95">
                {confirmed ? (
                  <div className="py-10 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-gold/15 border border-gold mx-auto flex items-center justify-center">
                      <Check className="w-6 h-6 text-gold" />
                    </div>
                    <h4 className="font-heading text-2xl text-ivory">
                      Strategy Call Reserved
                    </h4>
                    <p className="text-sm text-ivory/75 font-light">
                      {selectedDay} at {selectedTime} · Ember confirmation triggered.
                    </p>
                    <button
                      onClick={() => setConfirmed(false)}
                      className="text-xs uppercase tracking-widest text-gold hover:text-gold-light underline"
                    >
                      Change time
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <p className="text-sm text-ivory/75 font-light">
                      Select a time for your 30-minute diagnostic. (Update{" "}
                      <code className="text-gold">YOUR-USERNAME</code> in{" "}
                      <code className="text-gold">src/config/site.ts</code> to enable the live Cal.com calendar.)
                    </p>

                    <div className="grid grid-cols-3 gap-3">
                      {PREVIEW_DAYS.map((day) => (
                        <button
                          key={day}
                          onClick={() => setSelectedDay(day)}
                          className={`py-2.5 px-3 rounded-sm border text-xs font-sans transition-colors ${
                            selectedDay === day
                              ? "border-gold bg-gold/15 text-gold-light"
                              : "border-gold/20 text-ivory/75 hover:border-gold/40"
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {PREVIEW_TIMES.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`py-2.5 px-3 rounded-sm border text-xs font-mono transition-colors ${
                            selectedTime === time
                              ? "border-gold bg-gold/15 text-gold-light"
                              : "border-gold/20 text-ivory/75 hover:border-gold/40"
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        setConfirmed(true);
                        triggerEmberBurst();
                      }}
                      className="w-full py-3.5 rounded-sm bg-gold text-midnight font-sans font-semibold text-xs uppercase tracking-[0.18em] hover:bg-gold-light transition-colors"
                    >
                      Confirm {selectedDay} · {selectedTime}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Footer */}
            <div className="px-6 py-3 bg-midnight-dark border-t border-gold/15 flex items-center justify-between text-xs text-slate-caption">
              <span>{siteConfig.hero.underCta}</span>
              <a
                href={siteConfig.booking.calLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold/80 hover:text-gold flex items-center space-x-1"
              >
                <span>Direct Cal Link</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
