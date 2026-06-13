import type { Metadata } from "next";
import Link from "next/link";
import { SkillCard } from "@/components/skills";
import { SectionTitle } from "@/components/section-title";
import { buttonVariants } from "@/components/ui/button";
import { skills } from "@/data/skills";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Skills",
  "Explore all applications and tools used by Setya Pramudiya Hakim."
);

export default function SkillsPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionTitle
          title="All Skills"
          subtitle="Applications and tools I use for development and design"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 mt-12">
          {skills.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} index={index} />
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Link href="/" className={buttonVariants({ variant: "outline-accent" })}>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
