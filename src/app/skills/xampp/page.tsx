import type { Metadata } from "next";
import { GenericSkillPage } from "@/components/generic-skill-page";
import { getGenericSkill } from "@/data/skills";
import { createPageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";

const skill = getGenericSkill("xampp")!;

export const metadata: Metadata = createPageMetadata("XAMPP", skill.description);

export default function XAMPPPage() {
  if (!skill) return notFound();
  return <GenericSkillPage skill={skill} />;
}
