"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Check, X } from "lucide-react";

export default function WhoItsForSection() {
  const { headline, fitList, notForList } = siteConfig.whoItsFor;

  return (
    <section className="relative py-16 md:py-20 bg-midnight text-ivory overflow-hidden border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-10"
        >
          <span className="inline-block text-[10px] uppercase tracking-[0.25em] text-gold font-sans font-semibold mb-3">
            Who It&rsquo;s For
          </span>
          <h2 className="font-heading font-normal text-3xl sm:text-4xl text-ivory tracking-tight leading-[1.12]">
            {headline}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Built For */}
          <div className="bg-midnight-surface/75 border border-gold/25 rounded-sm p-7">
            <h3 className="font-heading text-lg text-gold font-medium mb-5 pb-3 border-b border-gold/15">
              Built for
            </h3>
            <div className="space-y-4">
              {fitList.map((item) => (
                <div key={item} className="flex items-start space-x-3 text-sm text-ivory/85 font-light">
                  <Check className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Not For */}
          <div className="bg-midnight-dark/80 border border-oxblood/40 rounded-sm p-7">
            <h3 className="font-heading text-lg text-oxblood-glow font-medium mb-5 pb-3 border-b border-oxblood/25">
              Not for
            </h3>
            <div className="space-y-4">
              {notForList.map((item) => (
                <div key={item} className="flex items-start space-x-3 text-sm text-ivory/75 font-light">
                  <X className="w-4 h-4 text-oxblood-glow flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
