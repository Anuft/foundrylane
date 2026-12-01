"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { Check, Clock, Mail, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { triggerEmberBurst } from "./EmberBurst";

interface StrategySlotPickerProps {
  variant?: "inline" | "modal";
  onConfirm?: () => void;
}

interface DayOption {
  key: string;
  label: string;
  isToday: boolean;
  availableTimes: { label: string; hour: number; minute: number }[];
}

const DAILY_SLOTS = [
  { label: "10:00 AM", hour: 10, minute: 0 },
  { label: "1:30 PM", hour: 13, minute: 30 },
  { label: "4:00 PM", hour: 16, minute: 0 },
];

function buildLiveDays(now: Date): DayOption[] {
  const days: DayOption[] = [];
  const formatter = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  for (let offset = 0; offset < 10 && days.length < 3; offset++) {
    const candidate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    const weekday = candidate.getDay();
    if (weekday === 0 || weekday === 6) continue;

    const isToday = offset === 0;
    const availableTimes = DAILY_SLOTS.filter((slot) => {
      if (!isToday) return true;
      const slotTime = new Date(
        candidate.getFullYear(),
        candidate.getMonth(),
        candidate.getDate(),
        slot.hour,
        slot.minute
      );
      return slotTime.getTime() - now.getTime() > 30 * 60 * 1000;
    });

    if (availableTimes.length === 0) continue;

    days.push({
      key: `${candidate.getFullYear()}-${candidate.getMonth()}-${candidate.getDate()}`,
      label: isToday
        ? `Today, ${formatter.format(candidate).split(", ")[1]}`
        : formatter.format(candidate),
      isToday,
      availableTimes,
    });
  }

  return days;
}

export default function StrategySlotPicker({
  variant = "inline",
  onConfirm,
}: StrategySlotPickerProps) {
  const [now, setNow] = useState<Date | null>(null);
  const [selectedDayKey, setSelectedDayKey] = useState<string>("");
  const [selectedTimeLabel, setSelectedTimeLabel] = useState<string>("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [activationNotice, setActivationNotice] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const slotBucket = now
    ? `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}-${Math.floor(
        now.getMinutes() / 5
      )}`
    : "";

  const days = useMemo(() => {
    if (!slotBucket) return [];
    return buildLiveDays(new Date());
  }, [slotBucket]);

  useEffect(() => {
    if (days.length === 0) return;
    const currentDay = days.find((d) => d.key === selectedDayKey) ?? days[0];
    if (currentDay.key !== selectedDayKey) {
      setSelectedDayKey(currentDay.key);
    }
    const validTime =
      currentDay.availableTimes.find((t) => t.label === selectedTimeLabel) ??
      currentDay.availableTimes[0];
    if (validTime && validTime.label !== selectedTimeLabel) {
      setSelectedTimeLabel(validTime.label);
    }
  }, [days, selectedDayKey, selectedTimeLabel]);

  const activeDay = days.find((d) => d.key === selectedDayKey) ?? days[0];

  const liveClockDisplay = useMemo(() => {
    if (!now) return "";
    return new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "short",
    }).format(now);
  }, [now]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Brand Strategy Call: ${name || "Founder"} (${activeDay?.label ?? ""} · ${selectedTimeLabel})`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company / Notes: ${company || "—"}`,
        `Requested Slot: ${activeDay?.label ?? ""} at ${selectedTimeLabel}`,
        `Local Time: ${liveClockDisplay}`,
      ].join("\n")
    );
    return `mailto:${siteConfig.booking.contactEmail}?subject=${subject}&body=${body}`;
  }, [name, email, company, activeDay, selectedTimeLabel, liveClockDisplay]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeDay || isSubmitting) return;

    setErrorMsg("");
    setActivationNotice("");
    setIsSubmitting(true);

    try {
      // 1. Try server-side Resend endpoint if configured
      const apiRes = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          day: activeDay.label,
          time: selectedTimeLabel,
          localTime: liveClockDisplay,
        }),
      });
      const apiText = await apiRes.text();
      const apiData = apiText ? JSON.parse(apiText) : { ok: false, fallbackToFormSubmit: true };

      if (apiData.ok) {
        setConfirmed(true);
        triggerEmberBurst();
        if (onConfirm) onConfirm();
        return;
      }

      if (!apiData.fallbackToFormSubmit) {
        setErrorMsg(apiData.error || "Please verify your details and try again.");
        return;
      }

      // 2. Fallback to FormSubmit AJAX directly to contactEmail
      const fsRes = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(siteConfig.booking.contactEmail)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            company: company.trim() || "Not provided",
            requested_slot: `${activeDay.label} at ${selectedTimeLabel}`,
            visitor_local_time: liveClockDisplay,
            _subject: `Strategy Call Request: ${name.trim()} (${activeDay.label} · ${selectedTimeLabel})`,
            _template: "table",
          }),
        }
      );

      const fsText = await fsRes.text();
      let fsData: { success?: boolean | string; message?: string } = {};
      try {
        fsData = fsText ? JSON.parse(fsText) : {};
      } catch {
        fsData = { success: false, message: "Unexpected response from mail relay." };
      }

      const isSuccess = fsRes.ok && (fsData.success === "true" || fsData.success === true);

      if (isSuccess) {
        setConfirmed(true);
        triggerEmberBurst();
        if (onConfirm) onConfirm();
      } else if (
        typeof fsData.message === "string" &&
        fsData.message.toLowerCase().includes("activat")
      ) {
        setActivationNotice(
          `One-time activation sent to ${siteConfig.booking.contactEmail}. Open your inbox and click "Activate Form" once to enable direct delivery.`
        );
      } else {
        setErrorMsg(fsData.message || "Could not send request. Please use the email button below.");
      }
    } catch {
      setErrorMsg("Network error while sending. You can send directly via your email app below.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!now || !activeDay) {
    return (
      <div className="p-8 text-center text-xs font-mono text-slate-caption">
        Syncing live availability...
      </div>
    );
  }

  if (confirmed) {
    return (
      <div className="py-10 px-6 text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-gold/15 border border-gold mx-auto flex items-center justify-center">
          <Check className="w-6 h-6 text-gold" />
        </div>
        <h3 className="font-heading text-2xl text-ivory">
          Strategy Call Request Sent
        </h3>
        <p className="text-sm text-ivory/80 font-light">
          {activeDay.label} at {selectedTimeLabel} · Sent to{" "}
          <span className="text-gold">{siteConfig.booking.contactEmail}</span>
        </p>
        <p className="text-xs text-slate-caption">
          We will confirm with a calendar invite to {email}.
        </p>
        <button
          onClick={() => setConfirmed(false)}
          className="mt-2 text-xs uppercase tracking-widest text-gold hover:text-gold-light underline"
        >
          Book another slot
        </button>
      </div>
    );
  }

  const slotForm = (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Live local time bar */}
      <div className="flex items-center justify-between text-[11px] font-mono text-gold/80 pb-2 border-b border-gold/10">
        <span className="flex items-center space-x-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span>LIVE TIME</span>
        </span>
        <span className="tabular-nums text-ivory/80">{liveClockDisplay}</span>
      </div>

      {/* Upcoming Days */}
      <div className="grid grid-cols-3 gap-2">
        {days.map((day) => (
          <button
            type="button"
            key={day.key}
            onClick={() => setSelectedDayKey(day.key)}
            className={`py-2 px-2.5 rounded-sm border text-xs font-sans transition-colors ${
              activeDay.key === day.key
                ? "border-gold bg-gold/15 text-gold-light"
                : "border-gold/20 text-ivory/75 hover:border-gold/40"
            }`}
          >
            {day.label}
          </button>
        ))}
      </div>

      {/* Available Times */}
      <div className="grid grid-cols-3 gap-2">
        {activeDay.availableTimes.map((time) => (
          <button
            type="button"
            key={time.label}
            onClick={() => setSelectedTimeLabel(time.label)}
            className={`py-2 px-2.5 rounded-sm border text-xs font-mono transition-colors ${
              selectedTimeLabel === time.label
                ? "border-gold bg-gold/15 text-gold-light"
                : "border-gold/20 text-ivory/75 hover:border-gold/40"
            }`}
          >
            {time.label}
          </button>
        ))}
      </div>

      {/* Founder Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          aria-label="Your name"
          className="w-full px-3.5 py-2.5 rounded-sm bg-midnight-dark border border-gold/25 text-xs sm:text-sm text-ivory placeholder:text-slate-caption focus:outline-none focus:border-gold"
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work email"
          aria-label="Work email"
          className="w-full px-3.5 py-2.5 rounded-sm bg-midnight-dark border border-gold/25 text-xs sm:text-sm text-ivory placeholder:text-slate-caption focus:outline-none focus:border-gold"
        />
      </div>

      <input
        type="text"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder="Company & goal (optional)"
        aria-label="Company and goal"
        className="w-full px-3.5 py-2.5 rounded-sm bg-midnight-dark border border-gold/25 text-xs sm:text-sm text-ivory placeholder:text-slate-caption focus:outline-none focus:border-gold"
      />

      {activationNotice && (
        <div className="p-3 rounded-sm border border-gold/40 bg-gold/10 text-xs text-gold-light space-y-2">
          <p>{activationNotice}</p>
          <a
            href={mailtoHref}
            className="inline-flex items-center space-x-1.5 underline text-gold hover:text-ivory"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Also open in email app</span>
          </a>
        </div>
      )}

      {errorMsg && (
        <div className="p-3 rounded-sm border border-oxblood-glow/50 bg-oxblood/15 text-xs text-ivory/90 space-y-2">
          <p>{errorMsg}</p>
          <a
            href={mailtoHref}
            className="inline-flex items-center space-x-1.5 underline text-gold hover:text-gold-light"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Send directly to {siteConfig.booking.contactEmail}</span>
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 rounded-sm bg-gold text-midnight font-sans font-semibold text-xs uppercase tracking-[0.18em] hover:bg-gold-light transition-colors disabled:opacity-60 flex items-center justify-center space-x-2"
      >
        {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
        <span>
          {isSubmitting
            ? "Sending..."
            : `Confirm ${activeDay.label} · ${selectedTimeLabel}`}
        </span>
      </button>
    </form>
  );

  if (variant === "modal") {
    return (
      <div className="p-6 sm:p-8 bg-midnight/95 space-y-4">
        <p className="text-sm text-ivory/75 font-light">
          Choose an upcoming 30-minute window and enter your details. Requests go straight to{" "}
          <span className="text-gold">{siteConfig.booking.contactEmail}</span>.
        </p>
        {slotForm}
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 bg-midnight/70">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-5 space-y-3 border-b md:border-b-0 md:border-r border-gold/15 pb-5 md:pb-0 md:pr-6">
          <span className="text-[10px] font-mono uppercase tracking-widest text-gold">
            Direct Diagnostic
          </span>
          <h3 className="font-heading text-xl text-ivory">
            Brand Strategy Call
          </h3>
          <div className="flex items-center space-x-2 text-xs text-slate-caption">
            <Clock className="w-3.5 h-3.5 text-gold/70" />
            <span>30 minutes · Local time</span>
          </div>
          <p className="text-xs text-ivory/65 font-light leading-relaxed">
            Pick an upcoming slot and share your email. Your request is delivered directly to{" "}
            <span className="text-gold">{siteConfig.booking.contactEmail}</span>.
          </p>
        </div>

        <div className="md:col-span-7">{slotForm}</div>
      </div>
    </div>
  );
}
