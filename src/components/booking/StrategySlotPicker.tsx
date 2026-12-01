"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Clock } from "lucide-react";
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
    // Skip Saturday (6) and Sunday (0)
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
      // Require at least 30 minutes lead time for same-day slots
      return slotTime.getTime() - now.getTime() > 30 * 60 * 1000;
    });

    if (availableTimes.length === 0) continue;

    days.push({
      key: `${candidate.getFullYear()}-${candidate.getMonth()}-${candidate.getDate()}`,
      label: isToday ? `Today, ${formatter.format(candidate).split(", ")[1]}` : formatter.format(candidate),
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
  const [confirmed, setConfirmed] = useState(false);

  // Tick live local clock on the client
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = useMemo(() => (now ? buildLiveDays(now) : []), [now]);

  // Keep selected day/time synchronized with valid upcoming slots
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

  const handleConfirm = () => {
    setConfirmed(true);
    triggerEmberBurst();
    if (onConfirm) onConfirm();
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
          Strategy Call Reserved
        </h3>
        <p className="text-sm text-ivory/75 font-light">
          {activeDay.label} at {selectedTimeLabel} · Confirmation ready.
        </p>
        <button
          onClick={() => setConfirmed(false)}
          className="mt-2 text-xs uppercase tracking-widest text-gold hover:text-gold-light underline"
        >
          Choose another slot
        </button>
      </div>
    );
  }

  const slotControls = (
    <div className="space-y-4">
      {/* Live local time bar */}
      <div className="flex items-center justify-between text-[11px] font-mono text-gold/80 pb-2 border-b border-gold/10">
        <span className="flex items-center space-x-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span>LIVE TIME</span>
        </span>
        <span className="tabular-nums text-ivory/80">{liveClockDisplay}</span>
      </div>

      {/* Upcoming Days */}
      <div className="grid grid-cols-3 gap-2.5">
        {days.map((day) => (
          <button
            key={day.key}
            onClick={() => setSelectedDayKey(day.key)}
            className={`py-2.5 px-3 rounded-sm border text-xs font-sans transition-colors ${
              activeDay.key === day.key
                ? "border-gold bg-gold/15 text-gold-light"
                : "border-gold/20 text-ivory/75 hover:border-gold/40"
            }`}
          >
            {day.label}
          </button>
        ))}
      </div>

      {/* Available Times for Selected Day */}
      <div className="grid grid-cols-3 gap-2.5">
        {activeDay.availableTimes.map((time) => (
          <button
            key={time.label}
            onClick={() => setSelectedTimeLabel(time.label)}
            className={`py-2.5 px-3 rounded-sm border text-xs font-mono transition-colors ${
              selectedTimeLabel === time.label
                ? "border-gold bg-gold/15 text-gold-light"
                : "border-gold/20 text-ivory/75 hover:border-gold/40"
            }`}
          >
            {time.label}
          </button>
        ))}
      </div>

      <button
        onClick={handleConfirm}
        className="w-full py-3.5 rounded-sm bg-gold text-midnight font-sans font-semibold text-xs uppercase tracking-[0.18em] hover:bg-gold-light transition-colors"
      >
        Confirm {activeDay.label} · {selectedTimeLabel}
      </button>
    </div>
  );

  if (variant === "modal") {
    return (
      <div className="p-6 sm:p-8 bg-midnight/95 space-y-5">
        <p className="text-sm text-ivory/75 font-light">
          Select an upcoming 30-minute window in your local time for a confidential brand diagnostic.
        </p>
        {slotControls}
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 bg-midnight/70">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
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
            Pick an upcoming slot to lock in a private diagnostic session with a founding partner.
          </p>
        </div>

        <div className="md:col-span-7">{slotControls}</div>
      </div>
    </div>
  );
}
