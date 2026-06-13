"use client";

import { motion } from "framer-motion";
import { Experience } from "@/types";

interface TimelineProps {
  items: Experience[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="mt-8">
      <div className="w-full mx-auto">
        <div className="relative border-l border-[#1A1A1A] ml-4 md:ml-6">
          <div className="space-y-8">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                <div className="absolute -left-[6.5px] top-6 w-3 h-3 rounded-full bg-primary neon-glow ring-4 ring-[#050505]" />
                <div className="p-5 rounded-xl border border-[#1A1A1A] bg-[#0B0B0B] card-hover">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-primary">{item.company}</p>
                    </div>
                    <div className="text-sm text-[#888888] font-medium bg-[#141414] px-3 py-1 rounded-full w-fit">
                      {item.startDate} — {item.endDate}
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {item.description.map((desc, i) => (
                      <li
                        key={i}
                        className="text-sm text-[#B3B3B3] flex items-start gap-2 font-normal"
                      >
                        <span className="text-primary shrink-0 mt-1">•</span>
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
