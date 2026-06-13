import type { Metadata } from "next";
import { GenericSkillPage } from "@/components/generic-skill-page";
import { getGenericSkill } from "@/data/skills";
import { createPageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";

const skill = getGenericSkill("adobe-photoshop")!;

export const metadata: Metadata = createPageMetadata(
  "Adobe Photoshop",
  skill.description
);

export default function AdobePhotoshopPage() {
  if (!skill) return notFound();
  return <GenericSkillPage skill={skill} />;
}
