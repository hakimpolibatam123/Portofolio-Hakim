import type { Metadata } from "next";
import { GenericSkillPage } from "@/components/generic-skill-page";
import { getGenericSkill } from "@/data/skills";
import { createPageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";

const skill = getGenericSkill("capcut")!;

export const metadata: Metadata = createPageMetadata("CapCut", skill.description);

export default function CapCutPage() {
  if (!skill) return notFound();
  return <GenericSkillPage skill={skill} />;
}
