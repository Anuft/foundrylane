"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { triggerEmberBurst } from "../booking/EmberBurst";
import Cal, { getCalApi } from "@calcom/embed-react";
import { Calendar, ShieldCheck, Check, Clock, ExternalLink } from "lucide-react";

interface BookingSectionProps {
  onOpenBookingModal: () => void;
}

const PREVIEW_DAYS = ["Tue, Oct 13", "Wed, Oct 14", "Thu, Oct 15"];
const PREVIEW_TIMES = ["10:00 AM", "1:30 PM", "4:00 PM"];

export default function BookingSection({ onOpenBookingModal }: BookingSectionProps) {
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [selectedDay, setSelectedDay] = useState(PREVIEW_DAYS[0]);
  const [selectedTime, setSelectedTime] = useState(PREVIEW_TIMES[1]);

  const isPlaceholderCal = siteConfig.booking.calLink.includes("YOUR-USERNAME");
  const calLinkPath = siteConfig.booking.calLink
    .replace("https://cal.com/", "")
    .replace("http://cal.com/", "");

  useEffect(() => {
    if (isPlaceholderCal) return;

    (async function () {
      try {
        const cal = await getCalApi();
        cal("ui", {
          theme: "dark",
          styles: { branding: { brandColor: "#C9A24B" } },
          hideEventTypeDetails: false,
          layout: "month_view",
        });

        cal("on", {
          action: "bookingSuccessful",
          callback: () => {
            setBookingConfirmed(true);
            triggerEmberBurst();
          },
        });
      } catch (e) {
        console.warn("Cal API notice:", e);
      }
    })();
  }, [isPlaceholderCal]);

  const handleConfirmSlot = () => {
    setBookingConfirmed(true);
    triggerEmberBurst();
  };

  return (
    <section
      id="book"
      className="relative py-16 md:py-22 bg-midnight text-ivory overflow-hidden border-t border-gold/25"
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[780px] h-[420px] bg-forge-glow blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-10 relative z-10">
        {/* Header + Molten Fill Button */}
        <div className="text-center mb-10">
          <h2 className="font-heading font-normal text-3xl sm:text-4xl md:text-5xl text-ivory tracking-tight leading-[1.1] mb-4">
            Your name enters the room before you do.
          </h2>
          <p className="font-sans text-sm sm:text-base text-ivory/75 font-light max-w-xl mx-auto mb-7">
            30 minutes with a founding partner. We audit your positioning and map your authority direction.
          </p>

          {/* Molten Gold Fill CTA Button */}
          <div className="flex flex-col items-center">
            <button
              onClick={() => {
                triggerEmberBurst();
                onOpenBookingModal();
              }}
              data-cursor="MOLTEN"
              className="relative group overflow-hidden px-9 py-4 rounded-sm border border-gold bg-midnight text-ivory font-sans font-semibold text-xs tracking-[0.2em] uppercase transition-all duration-300 shadow-gold-md hover:shadow-gold-lg"
            >
              <span className="absolute inset-0 bg-gradient-to-t from-gold-dark via-gold to-gold-bright translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              <span className="relative z-10 flex items-center space-x-2.5 text-gold-light group-hover:text-midnight transition-colors duration-300">
                <Calendar className="w-4 h-4" />
                <span>{siteConfig.hero.primaryCta}</span>
              </span>
            </button>

            <p className="mt-3 text-xs font-sans text-slate-caption flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-gold/80" />
              <span>{siteConfig.hero.underCta}</span>
            </p>
          </div>
        </div>

        {/* Cal.com Inline Scheduler Card */}
        <div className="rounded-sm border border-gold/30 bg-midnight-surface/90 shadow-2xl overflow-hidden">
          <div className="px-5 py-3.5 bg-midnight-dark border-b border-gold/20 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2.5">
              <span className="w-2 h-2 rounded-full bg-gold" />
              <span className="font-heading tracking-widest uppercase text-gold font-semibold">
                Strategy Call · 30 Min
              </span>
            </div>
            <a
              href={siteConfig.booking.calLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/80 hover:text-gold flex items-center space-x-1 font-mono text-[11px]"
            >
              <span>cal.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {!isPlaceholderCal ? (
            <div className="min-h-[460px] w-full bg-midnight/80 p-2">
              <Cal
                calLink={calLinkPath}
                style={{ width: "100%", height: "460px", overflow: "auto" }}
                config={{ layout: "month_view", theme: "dark" }}
              />
            </div>
          ) : (
            <div className="p-6 sm:p-8 bg-midnight/70">
              {bookingConfirmed ? (
                <div className="py-10 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-gold/15 border border-gold mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="font-heading text-2xl text-ivory">
                    Strategy Call Reserved
                  </h3>
                  <p className="text-sm text-ivory/75 font-light">
                    {selectedDay} at {selectedTime} · Preview confirmation triggered.
                  </p>
                  <button
                    onClick={() => setBookingConfirmed(false)}
                    className="mt-2 text-xs uppercase tracking-widest text-gold hover:text-gold-light underline"
                  >
                    Choose another slot
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5 space-y-3 border-b md:border-b-0 md:border-r border-gold/15 pb-5 md:pb-0 md:pr-6">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gold">
                      Cal.com Ready
                    </span>
                    <h3 className="font-heading text-xl text-ivory">
                      Brand Strategy Diagnostic
                    </h3>
                    <div className="flex items-center space-x-2 text-xs text-slate-caption">
                      <Clock className="w-3.5 h-3.5 text-gold/70" />
                      <span>30 minutes · Video Call</span>
                    </div>
                    <p className="text-xs text-ivory/65 font-light leading-relaxed">
                      Update <code className="text-gold">YOUR-USERNAME</code> in{" "}
                      <code className="text-gold">src/config/site.ts</code> to activate your live Cal.com calendar.
                    </p>
                  </div>

                  <div className="md:col-span-7 space-y-4">
                    <div className="grid grid-cols-3 gap-2">
                      {PREVIEW_DAYS.map((day) => (
                        <button
                          key={day}
                          onClick={() => setSelectedDay(day)}
                          className={`py-2 px-3 rounded-sm border text-xs font-sans transition-colors ${
                            selectedDay === day
                              ? "border-gold bg-gold/15 text-gold-light"
                              : "border-gold/20 text-ivory/70 hover:border-gold/40"
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {PREVIEW_TIMES.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`py-2 px-3 rounded-sm border text-xs font-mono transition-colors ${
                            selectedTime === time
                              ? "border-gold bg-gold/15 text-gold-light"
                              : "border-gold/20 text-ivory/70 hover:border-gold/40"
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={handleConfirmSlot}
                      className="w-full py-3 rounded-sm bg-gold text-midnight font-sans font-semibold text-xs uppercase tracking-[0.18em] hover:bg-gold-light transition-colors"
                    >
                      Confirm {selectedDay} · {selectedTime}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
