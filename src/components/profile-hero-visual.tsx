"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";

export function ProfileHeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative flex items-center justify-center w-full h-[600px] overflow-visible"
    >
      <div className="relative flex items-center justify-center w-[600px] h-[600px] max-w-full">

        {/* Ring 1 — outermost */}
        <div className="orbit-ring orbit-ring-1" aria-hidden="true">
          <div className="orbit-dot" style={{ top: "0%", left: "50%", transform: "translate(-50%, -50%)" }} />
        </div>

        {/* Ring 2 — middle */}
        <div className="orbit-ring orbit-ring-2" aria-hidden="true">
          <div className="orbit-dot" style={{ top: "50%", left: "0%", transform: "translate(-50%, -50%)" }} />
        </div>

        {/* Ring 3 — innermost */}
        <div className="orbit-ring orbit-ring-3" aria-hidden="true">
          <div className="orbit-dot" style={{ top: "85.36%", left: "85.36%", transform: "translate(-50%, -50%)" }} />
        </div>

        {/* Profile photo — floating freely, no clip, no border */}
        <div className="relative z-10 h-[520px] w-auto flex items-end justify-center overflow-visible">
          <Image
            src="/Gemini_Generated_Image_9e2eit9e2eit9e2e-Photoroom.png"
            alt={siteConfig.name}
            width={400}
            height={520}
            priority
            style={{ objectFit: "contain", height: "520px", width: "auto" }}
            className="z-10"
          />
          {/* Bottom fade — blends photo into page */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[28%] pointer-events-none z-20"
            style={{ background: "linear-gradient(to top, #0a0a0a 0%, transparent 100%)" }}
          />
        </div>

      </div>
    </motion.div>
  );
}
