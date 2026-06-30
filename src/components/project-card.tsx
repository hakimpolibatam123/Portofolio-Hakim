"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, GitBranch, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/types";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link href={`/projects/${project.id}`} className="block h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ scale: 1.02 }}
        className="group rounded-xl border border-[#1A1A1A] bg-[#0B0B0B] overflow-hidden card-hover h-full flex flex-col cursor-pointer"
      >
        <div className="relative aspect-video overflow-hidden bg-[#141414]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className={`transition-transform duration-500 group-hover:scale-105 ${
              project.tool === "adobe-photoshop" ? "object-contain" : "object-cover"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="p-5 flex-grow flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white group-hover:text-primary transition-colors mb-2 flex items-center justify-between">
              {project.title}
              <ArrowRight className="h-4 w-4 text-[#B3B3B3] group-hover:text-primary transition-colors transform group-hover:translate-x-1 duration-200" />
            </h3>
            <p className="text-sm text-[#B3B3B3] mb-4 line-clamp-2 font-normal">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="text-xs bg-[#141414] text-[#B3B3B3] border-[#1A1A1A]"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          <div className="text-xs text-primary font-semibold flex items-center gap-1 mt-auto">
            View Project Details <ArrowRight className="h-3 w-3" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
