import type { Metadata } from "next";
import { VSCodeSkillPage } from "@/components/vscode-skill-page";
import { vscodeDetail } from "@/data/skills";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "VS Code",
  vscodeDetail.description
);

export default function VSCodePage() {
  return <VSCodeSkillPage skill={vscodeDetail} />;
}
