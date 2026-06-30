"use client";

import { motion } from "framer-motion";
import {
  SiXampp,
  SiFirebase,
  SiCanva,
  SiJavascript,
  SiFlutter,
  SiLaravel,
  SiDart,
  SiPhp,
  SiObsstudio,
} from "react-icons/si";
import { FaGithub, FaHtml5, FaCss3Alt, FaFigma, FaReact } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { TbApi } from "react-icons/tb";
import { Sparkles } from "lucide-react";
import type { Skill } from "@/types";

/* ──────────────────────────────────────────────
   Text-based fallback icon (for missing react-icons)
────────────────────────────────────────────── */
function TextIcon({ label, color }: { label: string; color: string }) {
  return (
    <span
      style={{
        color,
        fontWeight: 800,
        fontSize: label.length > 2 ? "14px" : "18px",
        lineHeight: 1,
        fontFamily: "Inter, sans-serif",
        letterSpacing: "-0.02em",
      }}
    >
      {label}
    </span>
  );
}

/* ──────────────────────────────────────────────
   Skill definition
────────────────────────────────────────────── */
type SkillItem = {
  id: string;
  name: string;
  category: string;
  color: string;
  icon: React.ReactNode;
};

const skillItems: SkillItem[] = [
  {
    id: "vscode",
    name: "VS Code",
    category: "CODE EDITOR",
    color: "#007ACC",
    icon: <VscVscode size={32} color="#007ACC" />,
  },
  {
    id: "xampp",
    name: "XAMPP",
    category: "LOCAL SERVER",
    color: "#FB7A24",
    icon: <SiXampp size={32} color="#FB7A24" />,
  },
  {
    id: "firebase",
    name: "Firebase",
    category: "BACKEND SERVICE",
    color: "#FFCA28",
    icon: <SiFirebase size={32} color="#FFCA28" />,
  },
  {
    id: "api",
    name: "API",
    category: "WEB SERVICE",
    color: "#84cc16",
    icon: <TbApi size={32} color="#84cc16" />,
  },
  {
    id: "illustrator",
    name: "Adobe Illustrator",
    category: "VECTOR ART",
    color: "#FF9A00",
    icon: <TextIcon label="Ai" color="#FF9A00" />,
  },
  {
    id: "photoshop",
    name: "Adobe Photoshop",
    category: "IMAGE EDITING",
    color: "#31A8FF",
    icon: <TextIcon label="Ps" color="#31A8FF" />,
  },
  {
    id: "word",
    name: "Microsoft Word",
    category: "DOCUMENT",
    color: "#0078D4",
    icon: <TextIcon label="W" color="#0078D4" />,
  },
  {
    id: "excel",
    name: "Microsoft Excel",
    category: "SPREADSHEET",
    color: "#217346",
    icon: <TextIcon label="X" color="#217346" />,
  },
  {
    id: "powerpoint",
    name: "Microsoft PowerPoint",
    category: "PRESENTATION",
    color: "#D24726",
    icon: <TextIcon label="P" color="#D24726" />,
  },
  {
    id: "outlook",
    name: "Microsoft Outlook",
    category: "EMAIL",
    color: "#0078D4",
    icon: <TextIcon label="OL" color="#0078D4" />,
  },
  {
    id: "capcut",
    name: "CapCut",
    category: "VIDEO EDITING",
    color: "#84cc16",
    icon: <TextIcon label="CC" color="#84cc16" />,
  },
  {
    id: "canva",
    name: "Canva",
    category: "LAYOUT DESIGN",
    color: "#00C4CC",
    icon: <SiCanva size={32} color="#00C4CC" />,
  },
  {
    id: "github",
    name: "GitHub",
    category: "VERSION CONTROL",
    color: "#ffffff",
    icon: <FaGithub size={32} color="#ffffff" />,
  },
  {
    id: "claude",
    name: "AI Claude",
    category: "AI ASSISTANT",
    color: "#D97757",
    icon: <Sparkles size={32} color="#D97757" />,
  },
  {
    id: "html",
    name: "HTML",
    category: "MARKUP",
    color: "#E34F26",
    icon: <FaHtml5 size={32} color="#E34F26" />,
  },
  {
    id: "css",
    name: "CSS",
    category: "STYLING",
    color: "#1572B6",
    icon: <FaCss3Alt size={32} color="#1572B6" />,
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "SCRIPTING",
    color: "#F7DF1E",
    icon: <SiJavascript size={32} color="#F7DF1E" />,
  },
  {
    id: "flutter",
    name: "Flutter",
    category: "MOBILE FRAMEWORK",
    color: "#54C5F8",
    icon: <SiFlutter size={32} color="#54C5F8" />,
  },
  {
    id: "laravel",
    name: "Laravel",
    category: "PHP FRAMEWORK",
    color: "#FF2D20",
    icon: <SiLaravel size={32} color="#FF2D20" />,
  },
  {
    id: "dart",
    name: "Dart",
    category: "PROGRAMMING LANG",
    color: "#0175C2",
    icon: <SiDart size={32} color="#0175C2" />,
  },
  {
    id: "php",
    name: "PHP",
    category: "BACKEND LANG",
    color: "#777BB4",
    icon: <SiPhp size={32} color="#777BB4" />,
  },
  {
    id: "obs",
    name: "OBS Studio",
    category: "STREAMING",
    color: "#ffffff",
    icon: <SiObsstudio size={32} color="#ffffff" />,
  },
  {
    id: "figma",
    name: "Figma",
    category: "UI/UX DESIGN",
    color: "#F24E1E",
    icon: <FaFigma size={32} color="#F24E1E" />,
  },
  {
    id: "react",
    name: "React",
    category: "FRONTEND LIB",
    color: "#61DAFB",
    icon: <FaReact size={32} color="#61DAFB" />,
  },
];

/* ──────────────────────────────────────────────
   Hex → rgba helper
────────────────────────────────────────────── */
function hexToRgba(hex: string, alpha: number): string {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(255,255,255,${alpha})`;
  return `rgba(${r},${g},${b},${alpha})`;
}

/* ──────────────────────────────────────────────
   SkillCard — exported so skills/page.tsx can reuse it.
   Accepts the legacy Skill type from @/data/skills too.
────────────────────────────────────────────── */
export function SkillCard({
  skill,
  index = 0,
}: {
  skill: Skill;
  index?: number;
}) {
  // Try to find matching item for icon/color; fall back to generic
  const item = skillItems.find((s) => s.id === skill.id);
  const color = item?.color ?? "#84cc16";
  const icon = item?.icon ?? <TextIcon label={skill.name.slice(0, 2).toUpperCase()} color={color} />;
  const category = item?.category ?? "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="skill-card"
    >
      <div
        className="skill-card__icon-box"
        style={{ background: hexToRgba(color, 0.15) }}
      >
        {icon}
      </div>
      <span className="skill-card__name">{skill.name}</span>
      {category && (
        <span className="skill-card__category">{category}</span>
      )}
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Internal card using SkillItem (for the section)
────────────────────────────────────────────── */
function SkillItemCard({ item, index }: { item: SkillItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.03 }}
      className="skill-card"
    >
      <div
        className="skill-card__icon-box"
        style={{ background: hexToRgba(item.color, 0.15) }}
      >
        {item.icon}
      </div>
      <span className="skill-card__name">{item.name}</span>
      <span className="skill-card__category">{item.category}</span>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Skills Section
────────────────────────────────────────────── */
export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-[#050505]">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Skill &amp; Tools
          </h2>
          <div
            className="mx-auto mt-4 rounded-full"
            style={{
              width: 48,
              height: 4,
              background: "#84cc16",
              boxShadow: "0 0 14px rgba(132,204,22,0.55)",
            }}
          />
        </motion.div>

        {/* Grid */}
        <div className="skills-grid">
          {skillItems.map((item, i) => (
            <SkillItemCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
