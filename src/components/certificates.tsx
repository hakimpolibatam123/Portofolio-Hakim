"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "@/components/section-title";
import { CertificateCard } from "@/components/certificate-card";
import { certificates } from "@/data/certificates";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Certificate } from "@/types";

export function Certificates() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const categories = [
    "All",
    "Web Development",
    "Mobile Development",
    "Networking",
    "Software Engineering",
    "Design",
  ];

  const filteredCerts =
    activeCategory === "All"
      ? certificates
      : certificates.filter((c) => c.category === activeCategory);

  return (
    <section id="certificates" className="py-20 md:py-28 bg-[#050505] relative">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionTitle
          title="Certificates"
          subtitle="Credentials and learning achievements"
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeCategory === cat
                  ? "bg-primary text-[#050505]"
                  : "bg-[#141414] text-[#B3B3B3] hover:text-white border border-[#1A1A1A] hover:border-primary/50"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert, index) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              index={index}
              onClick={() => setSelectedCert(cert)}
            />
          ))}
        </div>

        {/* Mobile: swipe carousel */}
        <div className="md:hidden -mx-4">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar px-4 pb-4">
            {filteredCerts.map((cert, index) => (
              <div
                key={cert.id}
                className="w-[85vw] max-w-[340px] shrink-0 snap-start"
              >
                <CertificateCard
                  certificate={cert}
                  index={index}
                  onClick={() => setSelectedCert(cert)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal / Lightbox */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <button
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-primary/20 text-white transition-colors"
              onClick={() => setSelectedCert(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-auto h-auto max-w-[90vw] max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="object-contain max-w-[90vw] max-h-[90vh] rounded-lg shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
