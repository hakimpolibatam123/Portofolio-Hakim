"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";

export function ProfileHeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
      className="profile-showcase"
    >
      {/* ── Main Glow ── */}
      <motion.div
        className="profile-main-glow"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      {/* ── Main Ring (650px) ── */}
      <div className="profile-ring profile-ring--main" aria-hidden="true" />

      {/* ── Second Ring (580px) ── */}
      <div className="profile-ring profile-ring--inner" aria-hidden="true" />

      {/* ── Orbit Dot 1 — top-right ── */}
      <motion.div
        className="profile-orbit-dot profile-orbit-dot--1"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      >
        <span className="profile-orbit-dot__circle" />
      </motion.div>

      {/* ── Orbit Dot 2 — bottom-left ── */}
      <motion.div
        className="profile-orbit-dot profile-orbit-dot--2"
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      >
        <span className="profile-orbit-dot__circle" />
      </motion.div>

      {/* ── Photo ── */}
      <div className="profile-photo-wrapper">
        <Image
          src="/Gemini_Generated_Image_9e2eit9e2eit9e2e-Photoroom.png"
          alt={siteConfig.name}
          width={460}
          height={580}
          priority
          className="profile-photo-img"
        />
        {/* Bottom fade — blends photo into page */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[22%] pointer-events-none z-20"
          style={{
            background:
              "linear-gradient(to top, #050505 0%, transparent 100%)",
          }}
        />
      </div>

      {/* ── Availability Badge ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0 }}
        className="profile-availability"
      >
        <span className="profile-availability__dot" />
        <span className="profile-availability__text">
          Available for Internships
        </span>
      </motion.div>
    </motion.div>
  );
}
