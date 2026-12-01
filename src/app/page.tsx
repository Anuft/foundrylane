"use client";

import { useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import ProblemSection from "@/components/sections/ProblemSection";
import GoldPourTransition from "@/components/sections/GoldPourTransition";
import ShiftSection from "@/components/sections/ShiftSection";
import ForgeProcessSection from "@/components/process/ForgeProcessSection";
import ProofSection from "@/components/sections/ProofSection";
import OffersSection from "@/components/sections/OffersSection";
import WhoItsForSection from "@/components/sections/WhoItsForSection";
import FaqSection from "@/components/sections/FaqSection";
import BookingSection from "@/components/sections/BookingSection";
import Footer from "@/components/Footer";
import CalBookingModal from "@/components/booking/CalBookingModal";

export default function Home() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const openBooking = () => setIsBookingModalOpen(true);
  const closeBooking = () => setIsBookingModalOpen(false);

  return (
    <SmoothScroll>
      <CustomCursor />
      <Preloader />
      <Navbar onOpenBooking={openBooking} />

      <main className="relative min-h-screen bg-midnight text-ivory">
        {/* 1. HERO */}
        <HeroSection onOpenBooking={openBooking} />

        {/* 2. THE PROBLEM */}
        <ProblemSection />

        <GoldPourTransition direction="dark-to-light" />

        {/* 3. THE SHIFT */}
        <ShiftSection />

        <GoldPourTransition direction="light-to-dark" />

        {/* 4. THE FORGE PROCESS */}
        <ForgeProcessSection />

        {/* 5. PROOF */}
        <ProofSection />

        {/* 6. OFFERS */}
        <OffersSection onOpenBooking={openBooking} />

        {/* 7. WHO IT'S FOR */}
        <WhoItsForSection />

        {/* 8. FAQ */}
        <FaqSection />

        {/* 9. FINAL CTA & CAL.COM */}
        <BookingSection onOpenBookingModal={openBooking} />
      </main>

      <Footer onOpenBooking={openBooking} />
      <CalBookingModal isOpen={isBookingModalOpen} onClose={closeBooking} />
    </SmoothScroll>
  );
}
