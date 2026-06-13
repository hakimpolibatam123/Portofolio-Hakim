"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { GenericSkillDetail } from "@/types";
import { cn } from "@/lib/utils";

export function GenericSkillPage({ skill }: { skill: GenericSkillDetail }) {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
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

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12 p-6 md:p-10 rounded-2xl border border-[#1A1A1A] bg-[#0B0B0B]">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden bg-[#141414] flex items-center justify-center neon-glow shrink-0">
              <Image src={skill.logo} alt={skill.name} width={96} height={96} className="w-16 h-16 md:w-20 md:h-20" />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {skill.name}
              </h1>
              <p className="text-[#B3B3B3] text-base md:text-lg leading-relaxed font-normal">
                {skill.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-6 justify-center md:justify-start">
                {skill.tags.map((tag) => (
                  <Badge key={tag} className="bg-primary/10 text-primary border-primary/30">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl border border-[#1A1A1A] bg-[#0B0B0B]">
            <h2 className="text-lg font-semibold text-white mb-4">Highlights</h2>
            <ul className="space-y-3">
              {skill.highlights.map((item) => (
                <li
                  key={item}
                  className="text-sm text-[#B3B3B3] flex items-start gap-2"
                >
                  <span className="text-primary shrink-0 mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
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
