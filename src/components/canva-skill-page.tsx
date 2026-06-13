"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { CanvaSkillDetail } from "@/types";
import { cn } from "@/lib/utils";

export function CanvaSkillPage({ skill }: { skill: CanvaSkillDetail }) {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/skills"
            className={cn(buttonVariants({ variant: "ghost" }), "gap-2 mb-8 -ml-2 text-[#B3B3B3] hover:text-primary")}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Skills
          </Link>

          {/* Hero */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12 p-6 md:p-10 rounded-2xl border border-[#1A1A1A] bg-[#0B0B0B]">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden bg-[#141414] flex items-center justify-center neon-glow shrink-0">
              <Image src={skill.logo} alt={skill.name} width={96} height={96} className="w-16 h-16 md:w-20 md:h-20" />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {skill.name}
              </h1>
              <p className="text-[#B3B3B3] text-base md:text-lg leading-relaxed max-w-3xl font-normal">
                {skill.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-6 justify-center md:justify-start">
                {skill.tags.map((tag) => (
                  <Badge
                    key={tag}
                    className="bg-primary/10 text-primary border-primary/30"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="mb-12">
            <h2 className="text-xl font-bold text-white mb-6">Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {skill.gallery.map((img, i) => (
                <motion.div
                  key={img}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="relative aspect-square rounded-xl overflow-hidden border border-[#1A1A1A] bg-[#0B0B0B] card-hover"
                >
                  <Image src={img} alt={`${skill.name} gallery ${i + 1}`} fill className="object-cover" />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Related Tools */}
            <div className="p-6 rounded-xl border border-[#1A1A1A] bg-[#0B0B0B]">
              <h2 className="text-lg font-semibold text-white mb-4">Related Tools</h2>
              <div className="flex flex-wrap gap-2">
                {skill.relatedTools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-lg text-sm bg-[#141414] text-[#B3B3B3] border border-[#1A1A1A]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Related Projects */}
            <div className="p-6 rounded-xl border border-[#1A1A1A] bg-[#0B0B0B]">
              <h2 className="text-lg font-semibold text-white mb-4">Related Projects</h2>
              <ul className="space-y-3">
                {skill.relatedProjects.map((project) => (
                  <li
                    key={project}
                    className="text-sm text-[#B3B3B3] flex items-start gap-2"
                  >
                    <span className="text-primary shrink-0">•</span>
                    {project}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex justify-center mt-10">
            <Link href="/#contact" className={buttonVariants({ variant: "accent" })}>
              Work With Me
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
