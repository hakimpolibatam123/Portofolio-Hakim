"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import { Certificate } from "@/types";
import { cn } from "@/lib/utils";

export function CertificateCard({
  certificate,
  index,
  onClick,
}: {
  certificate: Certificate;
  index: number;
  onClick?: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="group rounded-xl border border-[#1A1A1A] bg-[#0B0B0B] overflow-hidden card-hover h-full cursor-pointer flex flex-col"
      onClick={onClick}
    >
      <div className="relative h-[200px] w-full overflow-hidden bg-[#141414]">
        <Image
          src={certificate.image}
          alt={certificate.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Hover overlay with zoom icon */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="p-3 bg-primary/90 rounded-full text-black transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <ZoomIn className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs text-primary font-medium">{certificate.year}</span>
          <h3 className="text-base font-bold text-white group-hover:text-primary transition-colors mt-1 mb-1 line-clamp-2">
            {certificate.title}
          </h3>
          <p className="text-sm text-[#888888] font-normal">{certificate.issuer}</p>
        </div>
      </div>


    </motion.div>
  );
}
