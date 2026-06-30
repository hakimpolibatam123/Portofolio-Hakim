"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { ProfileHeroVisual } from "@/components/profile-hero-visual";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";

/* ── fade-up factory ── */
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 } as const,
  animate: { opacity: 1, y: 0 } as const,
  transition: { duration: 0.65, delay, ease: "easeOut" } as const,
});

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero-section">
      {/* ═══ Background Effects ═══ */}
      <div className="hero-bg" aria-hidden="true">
        {/* Radial green gradient */}
        <div className="hero-bg__gradient" />
        {/* Subtle grid */}
        <div className="hero-bg__grid" />
        {/* Particles */}
        <div className="hero-bg__particle hero-bg__particle--1" />
        <div className="hero-bg__particle hero-bg__particle--2" />
        <div className="hero-bg__particle hero-bg__particle--3" />
        <div className="hero-bg__particle hero-bg__particle--4" />
        <div className="hero-bg__particle hero-bg__particle--5" />
      </div>

      {/* ═══ Container ═══ */}
      <div className="hero-container">
        {/* ── LEFT SIDE (45%) ── */}
        <div className="hero-left">
          {/* Badge */}
          <motion.div {...fadeUp(0.1)} className="hero-badge">
            Hi, I&apos;m 👋
          </motion.div>

          {/* Name */}
          <motion.h1 {...fadeUp(0.2)} className="hero-name">
            <span className="hero-name__first">Setya</span>
            <span className="hero-name__last">Pramudiya Hakim</span>
          </motion.h1>

          {/* Title + Institution */}
          <motion.div {...fadeUp(0.3)} className="hero-title-block">
            <p className="hero-title">{siteConfig.title}</p>
            <p className="hero-institution">{siteConfig.institution}</p>
          </motion.div>

          {/* Accent Line */}
          <motion.div {...fadeUp(0.35)} className="hero-accent-line" />

          {/* Description */}
          <motion.p {...fadeUp(0.4)} className="hero-description">
            I build digital products that are clean, functional, and
            user-focused. Passionate about building impactful solutions through
            code and design.
          </motion.p>

          {/* Buttons */}
          <motion.div {...fadeUp(0.5)} className="hero-buttons">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="hero-btn hero-btn--primary"
              onClick={() => scrollTo("contact")}
            >
              Contact Me
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="hero-btn hero-btn--outline"
              onClick={() => scrollTo("projects")}
            >
              View Projects
            </motion.button>
          </motion.div>

          {/* Social Icons */}
          <motion.div {...fadeUp(0.6)} className="hero-socials">
            <a
              href="https://github.com/hakimpolibatam123"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-icon"
              aria-label="GitHub"
            >
              <FaGithub size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-icon"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href="https://www.instagram.com/hakimmm_18?igsh=bzRwNnQxOGN3NXYx&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-icon"
              aria-label="Instagram"
            >
              <FaInstagram size={22} />
            </a>
            <a
              href="mailto:setyapramudiya18@gmail.com"
              className="hero-social-icon"
              aria-label="Email"
            >
              <FaEnvelope size={22} />
            </a>
          </motion.div>
        </div>

        {/* ── RIGHT SIDE (55%) ── */}
        <div className="hero-right">
          <ProfileHeroVisual />
        </div>
      </div>
    </section>
  );
}
