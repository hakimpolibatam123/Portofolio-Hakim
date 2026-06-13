"use client";

import { motion } from "framer-motion";
import { aboutContent } from "@/data/site";
import { getInfoIcon } from "@/lib/icons";
import { SectionTitle } from "@/components/section-title";

export function About() {
  return (
    <section id="about" className="pt-10 pb-20 md:pb-28">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionTitle title="About" subtitle="Who I am and what I do" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 p-6 md:p-10 rounded-2xl border border-[#1A1A1A] bg-[#0B0B0B] card-hover"
        >
          <p className="text-[#B3B3B3] text-base md:text-lg leading-relaxed max-w-4xl font-normal">
            {aboutContent.bio}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-8">
          {aboutContent.infoCards.map((card, index) => {
            const Icon = getInfoIcon(card.icon);
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="p-5 md:p-6 rounded-xl border border-[#1A1A1A] bg-[#0B0B0B] card-hover"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-primary">
                    {card.label}
                  </span>
                </div>
                <p className="text-white text-sm md:text-base leading-relaxed font-normal">
                  {card.value}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
