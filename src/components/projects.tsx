"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/section-title";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

const toolFilters = [
  { id: "all", label: "All", icon: null },
  { id: "vscode", label: "VSCode", icon: "/images/skills/vscode.png" },
  { id: "figma", label: "Figma", icon: "/images/skills/figma.png" },
  { id: "adobe-illustrator", label: "Illustrator", icon: "/images/skills/adobe-illustrator.png" },
  { id: "adobe-photoshop", label: "Photoshop", icon: "/images/skills/adobe-photoshop.png" },
];

export function Projects() {
  const [activeTool, setActiveTool] = useState("all");

  const filtered = activeTool === "all"
    ? projects
    : projects.filter((p) => {
        if (!p.tool) return false;
        const tools = p.tool.split(",").map((t) => t.trim().toLowerCase());
        return tools.includes(activeTool.toLowerCase());
      });

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionTitle
          title="Projects"
          subtitle="Selected works and academic projects"
        />

        {/* Icon-based filter */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-8 mb-12">
          {toolFilters.map((tool) => (
            <motion.button
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all border",
                activeTool === tool.id
                  ? "bg-primary text-[#050505] border-primary"
                  : "bg-[#141414] text-[#B3B3B3] hover:text-white border-[#1A1A1A] hover:border-primary/50"
              )}
            >
              {tool.icon ? (
                <Image
                  src={tool.icon}
                  alt={tool.label}
                  width={18}
                  height={18}
                  className="shrink-0 drop-shadow-sm"
                />
              ) : null}
              {tool.label}
            </motion.button>
          ))}
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Mobile: swipe carousel */}
        <div className="md:hidden -mx-4">
          <div
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar px-4 pb-4"
            style={{ scrollPaddingLeft: "1rem" }}
          >
            {filtered.map((project, index) => (
              <div
                key={project.id}
                className="w-[85vw] max-w-[340px] shrink-0 snap-start"
              >
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
