"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { VSCodeSkillDetail } from "@/types";
import { cn } from "@/lib/utils";

function SkillSection({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="p-6 rounded-xl border border-[#1A1A1A] bg-[#0B0B0B] card-hover">
      <h2 className="text-lg font-semibold text-white mb-4">{title}</h2>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="px-3 py-1.5 rounded-lg text-sm bg-[#141414] text-[#B3B3B3] border border-[#1A1A1A] hover:border-primary/40 hover:text-primary transition-colors"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function VSCodeSkillPage({ skill }: { skill: VSCodeSkillDetail }) {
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
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <SkillSection title="Programming Languages" items={skill.programmingLanguages} />
            <SkillSection title="Frameworks" items={skill.frameworks} />
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <SkillSection title="Tools" items={skill.tools} />
            <div className="p-6 rounded-xl border border-[#1A1A1A] bg-[#0B0B0B] card-hover">
              <h2 className="text-lg font-semibold text-white mb-4">Projects</h2>
              <ul className="space-y-3">
                {skill.projects.map((project) => (
                  <motion.li
                    key={project}
                    whileHover={{ x: 4 }}
                    className="text-sm text-[#B3B3B3] flex items-center gap-3 p-3 rounded-lg bg-[#141414] border border-[#1A1A1A] hover:border-primary/40 transition-colors"
                  >
                    <span className="w-2 h-2 rounded-full bg-primary neon-glow shrink-0" />
                    <span className="text-white font-medium">{project}</span>
                  </motion.li>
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
