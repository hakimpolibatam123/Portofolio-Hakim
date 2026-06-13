"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { ProfileHeroVisual } from "@/components/profile-hero-visual";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex items-center overflow-x-hidden pt-20 pb-10"
    >
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[50%] h-[70%] opacity-40"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(182,255,0,0.12) 0%, transparent 65%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1440px] w-full px-4 md:px-8 py-4 md:py-6 lg:py-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-8">
          {/* Text — 55% desktop, left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="w-full lg:w-[55%] order-2 lg:order-1 text-center lg:text-left"
          >
            {/* Availability badge */}
            <div
              className="inline-flex items-center gap-2 border border-[#84cc16]/50 rounded-full px-4 py-2 text-sm mb-6"
              style={{ boxShadow: "0 0 10px rgba(132,204,22,0.2)" }}
            >
              <span className="w-2 h-2 rounded-full bg-[#84cc16] animate-pulse" />
              <span className="text-white">Available for Internship</span>
            </div>

            <p className="text-sm text-[#B3B3B3] uppercase tracking-[0.2em] mb-4 font-normal">
              Welcome to my portfolio
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
              {siteConfig.name}
            </h1>

            <div className="space-y-1 mb-8">
              <p className="text-lg md:text-xl text-primary font-semibold">
                {siteConfig.title}
              </p>
              <p className="text-base md:text-lg text-[#B3B3B3] font-normal">
                {siteConfig.institution}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 mb-10">
              <Button
                variant="accent"
                size="lg"
                onClick={() => scrollTo("contact")}
              >
                Contact Me
              </Button>
              <Button
                variant="outline-accent"
                size="lg"
                onClick={() => scrollTo("projects")}
              >
                View Projects
              </Button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-3">
              <a
                href="https://github.com/hakimpolibatam123"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-[44px] h-[44px] rounded-[10px] bg-white/5 border border-white/10 text-white hover:bg-[#84cc16]/15 hover:border-[#84cc16]/50 hover:text-[#84cc16] transition-all duration-200"
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-[44px] h-[44px] rounded-[10px] bg-white/5 border border-white/10 text-white hover:bg-[#84cc16]/15 hover:border-[#84cc16]/50 hover:text-[#84cc16] transition-all duration-200"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://www.instagram.com/hakimmm_18?igsh=bzRwNnQxOGN3NXYx&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-[44px] h-[44px] rounded-[10px] bg-white/5 border border-white/10 text-white hover:bg-[#84cc16]/15 hover:border-[#84cc16]/50 hover:text-[#84cc16] transition-all duration-200"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </a>

            </div>
          </motion.div>

          {/* Photo — 45% desktop, right */}
          <div className="w-full lg:w-[45%] order-1 lg:order-2 flex justify-center lg:justify-end overflow-visible">
            <ProfileHeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
