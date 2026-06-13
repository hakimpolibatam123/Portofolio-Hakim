"use client";

import { SiFlutter, SiLaravel, SiCanva, SiFigma, SiXampp } from "react-icons/si";
import { FaHtml5, FaCss3Alt, FaGithub } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { SectionTitle } from "@/components/section-title";

type SkillEntry = {
  id: string;
  name: string;
  icon: React.ReactNode;
};

const allSkills: SkillEntry[] = [
  // Row 1
  { id: "vscode",      name: "VS Code",           icon: <VscVscode  size={40} color="#007ACC" /> },
  { id: "github",      name: "GitHub",            icon: <FaGithub   size={40} color="#ffffff" /> },
  { id: "figma",       name: "Figma",             icon: <SiFigma    size={40} color="#F24E1E" /> },
  { id: "flutter",     name: "Flutter",           icon: <SiFlutter      size={40} color="#54C5F8" /> },
  { id: "laravel",     name: "Laravel",           icon: <SiLaravel      size={40} color="#FF2D20" /> },
  { id: "css",         name: "CSS3",              icon: <FaCss3Alt      size={40} color="#264de4" /> },
  // Row 2
  { id: "html",        name: "HTML5",             icon: <FaHtml5        size={40} color="#e34c26" /> },
  { id: "xampp",       name: "XAMPP",             icon: <SiXampp        size={40} color="#FB7A24" /> },
  {
    id: "illustrator",
    name: "Adobe Illustrator",
    icon: (
      <span style={{ color: "#FF9A00", fontWeight: "bold", fontSize: "20px", lineHeight: 1 }}>
        Ai
      </span>
    ),
  },
  { id: "photoshop",   name: "Adobe Photoshop",   icon: <span style={{ color: "#31A8FF", fontWeight: "bold", fontSize: "20px", lineHeight: 1 }}>Ps</span> },
  { id: "canva",       name: "Canva",             icon: <SiCanva        size={40} color="#00C4CC" /> },
  {
    id: "capcut",
    name: "CapCut",
    icon: (
      <span style={{ color: "#84cc16", fontWeight: "bold", fontSize: "20px", lineHeight: 1 }}>
        CC
      </span>
    ),
  },
];

const row1 = allSkills.slice(0, 6);
const row2 = allSkills.slice(6);

function IconBubble({ skill }: { skill: SkillEntry }) {
  return (
    <div className="skill-icon-bubble" title={skill.name}>
      {skill.icon}
    </div>
  );
}

function MarqueeRow({
  items,
  reverse = false,
  duration = "20s",
}: {
  items: SkillEntry[];
  reverse?: boolean;
  duration?: string;
}) {
  const tripled = [...items, ...items, ...items];

  return (
    <div
      className="overflow-hidden w-full"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <div
        className="flex gap-8 w-max"
        style={{
          animation: `${reverse ? "marquee-reverse" : "marquee"} ${duration} linear infinite`,
        }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLElement).style.animationPlayState = "paused")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLElement).style.animationPlayState = "running")
        }
      >
        {tripled.map((skill, i) => (
          <IconBubble key={`${skill.id}-${i}`} skill={skill} />
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-[#050505]">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionTitle
          title="Skills"
          subtitle="Applications and tools I use daily"
        />

        <div className="mt-12 flex flex-col gap-8">
          <MarqueeRow items={row1} reverse={false} duration="20s" />
          <MarqueeRow items={row2} reverse={true}  duration="25s" />
        </div>
      </div>
    </section>
  );
}
