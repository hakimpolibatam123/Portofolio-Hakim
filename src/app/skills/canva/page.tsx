import type { Metadata } from "next";
import { CanvaSkillPage } from "@/components/canva-skill-page";
import { canvaDetail } from "@/data/skills";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Canva",
  canvaDetail.description
);

export default function CanvaPage() {
  return <CanvaSkillPage skill={canvaDetail} />;
}
