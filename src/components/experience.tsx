"use client";

import { useState } from "react";
import { SectionTitle } from "@/components/section-title";
import { Timeline } from "@/components/timeline";
import { experiences } from "@/data/experience";
import { cn } from "@/lib/utils";

export function Experience() {
  const [activeTab, setActiveTab] = useState<"projects" | "work" | "internship">("projects");

  const tabs = [
    { id: "projects",   label: "Project Experience" },
    { id: "work",       label: "Work Experience" },
    { id: "internship", label: "Internship Experience" },
  ] as const;
  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionTitle
          title="Experience & Journey"
          subtitle="My professional and academic milestones"
        />

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-medium transition-all",
                activeTab === tab.id
                  ? "bg-primary text-[#050505]"
                  : "bg-[#141414] text-[#B3B3B3] hover:text-white border border-[#1A1A1A] hover:border-primary/50"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <Timeline items={experiences[activeTab]} />
        </div>
      </div>
    </section>
  );
}
