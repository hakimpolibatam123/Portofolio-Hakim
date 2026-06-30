"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, ExternalLink, GitBranch, Terminal, 
  Layers, Cpu, ShieldCheck, Star, ChevronLeft, ChevronRight 
} from "lucide-react";
import { projects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";

/* Helper for matching tech name to corresponding icon badge */
function getTechIcon(name: string) {
  const n = name.toLowerCase();
  
  // Custom styled dot/shape class names
  const iconBase = "w-4 h-4 shrink-0";
  
  if (n.includes("flutter")) {
    return (
      <svg className={`${iconBase} text-[#54C5F8]`} viewBox="0 0 24 24" fill="currentColor">
        <path d="M14.314 0L2.3 12L6 15.7L21.684 0H14.314ZM14.314 24L21.684 24L11.837 14.15L8.134 17.85L14.314 24Z"/>
      </svg>
    );
  }
  if (n.includes("laravel")) {
    return (
      <svg className={`${iconBase} text-[#FF2D20]`} viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.9 14.475v-8.95c0-.425-.3-.775-.725-.85L12.575.05c-.375-.125-.775-.125-1.15 0L2.825 4.675c-.425.075-.725.425-.725.85v8.95c0 .35.2.65.525.775l8.6 4.775c.375.125.775.125 1.15 0l8.6-4.775c.325-.125.525-.425.525-.775zm-1.85-.35l-7.475 4.15v-4.175l3.85-2.15v-1.625l-3.85 2.15v-4.225l7.475-4.15v10.025z"/>
      </svg>
    );
  }
  if (n.includes("firebase")) {
    return (
      <svg className={`${iconBase} text-[#FFCA28]`} viewBox="0 0 24 24" fill="currentColor">
        <path d="M3.89 15.72L11.23 2.12c.3-.56 1.1-.56 1.4 0l1.83 3.42L3.89 15.72zM19.5 13.91L13.8 3.25l-1.4 2.61 5.4 10.05 1.7-2zM4.1 16.63L11.23 23c.3.28.77.28 1.07 0l7.13-6.37-15.3-6z"/>
      </svg>
    );
  }
  if (n.includes("figma")) {
    return (
      <svg className={`${iconBase} text-[#F24E1E]`} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C8.685 0 6 2.685 6 6c0 1.635.66 3.12 1.725 4.2C6.66 11.28 6 12.765 6 14.4c0 3.315 2.685 6 6 6s6-2.685 6-6c0-1.635-.66-3.12-1.725-4.2C17.34 9.12 18 7.635 18 6c0-3.315-2.685-6-6-6z"/>
      </svg>
    );
  }
  if (n.includes("canva")) {
    return <Layers className={`${iconBase} text-[#00C4CC]`} />;
  }
  if (n.includes("photoshop")) {
    return (
      <span className="text-[10px] font-extrabold text-[#31A8FF] bg-[#31A8FF]/10 px-1 rounded border border-[#31A8FF]/20 leading-none py-0.5">
        Ps
      </span>
    );
  }
  if (n.includes("illustrator")) {
    return (
      <span className="text-[10px] font-extrabold text-[#FF9A00] bg-[#FF9A00]/10 px-1 rounded border border-[#FF9A00]/20 leading-none py-0.5">
        Ai
      </span>
    );
  }
  if (n.includes("php")) {
    return <Cpu className={`${iconBase} text-[#777BB4]`} />;
  }
  if (n.includes("react") || n.includes("next")) {
    return (
      <svg className={`${iconBase} text-[#61DAFB]`} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 10.64a2.9 2.9 0 0 0-1.48-2.34c-1.3-.77-3.23-.42-5.46.97-1.34-.87-2.75-1.58-4.17-2.1l-.3-.77C11.69 3.9 10.42 2 9.07 1.2a2.9 2.9 0 0 0-2.77 0c-1.35.8-2.62 2.7-3.52 5.2l-.3.77c-1.42.52-2.83 1.23-4.17 2.1-2.23-1.39-4.16-1.74-5.46-.97A2.9 2.9 0 0 0 1.37 10.8a2.9 2.9 0 0 0 1.48 2.34c1.3.77 3.23.42 5.46-.97 1.34.87 2.75 1.58 4.17 2.1l.3.77c.9 2.5 2.17 4.4 3.52 5.2a2.9 2.9 0 0 0 2.77 0c1.35-.8 2.62-2.7 3.52-5.2l.3-.77c1.42-.52 2.83-1.23 4.17-2.1 2.23 1.39 4.16 1.74 5.46.97A2.9 2.9 0 0 0 24 13.36Z"/>
      </svg>
    );
  }
  if (n.includes("github") || n.includes("git")) {
    return <GitBranch className={`${iconBase} text-white`} />;
  }
  if (n.includes("android")) {
    return <Cpu className={`${iconBase} text-[#3DDC84]`} />;
  }
  if (n.includes("api")) {
    return <Terminal className={`${iconBase} text-[#84cc16]`} />;
  }
  
  return <Terminal className={`${iconBase} text-[#84cc16]`} />;
}

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  
  const slug = params?.slug as string;
  const project = projects.find((p) => p.id === slug);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center px-4">
        <h1 className="text-2xl font-bold mb-4">Project not found</h1>
        <Link href="/" className="text-[#84cc16] hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Go back to home
        </Link>
      </div>
    );
  }

  const imagesList = project.images || [project.image];
  const techStack = project.techStack || project.tags.map(tag => ({ name: tag, icon: tag }));

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % imagesList.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + imagesList.length) % imagesList.length);
  };

  // Touch Swipe handlers
  const minSwipeDistance = 50;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 pb-16">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-20">
        
        {/* 1. TOP NAVIGATION */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <Link 
            href="/#projects" 
            className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors w-fit group"
          >
            <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform" />
            Back to Projects
          </Link>
          
          <div className="text-xs text-white/40 font-medium">
            Projects <span className="mx-2 text-white/20">&gt;</span> <span className="text-[#84cc16]">{project.title}</span>
          </div>
        </div>

        {/* 2. MAIN GRID (2 Columns on Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT SIDE COLUMN (Description, Stats, Tech) */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-8">
            
            {/* a) Project Title */}
            <div>
              <h1 className="text-3xl md:text-[32px] font-extrabold text-white tracking-tight leading-tight mb-3">
                {project.title}
              </h1>
              <div className="w-[60px] h-1 bg-[#84cc16] rounded-full shadow-[0_0_8px_rgba(132,204,22,0.4)]" />
            </div>

            {/* b) Description */}
            <p className="text-sm leading-[1.7] text-white/60 font-normal">
              {project.description}
            </p>

            {/* c) Stats Boxes (2 side-by-side) */}
            <div className="grid grid-cols-2 gap-4">
              {/* Stat 1: Total Tech */}
              <div className="flex items-center gap-4 bg-white/[0.03] border border-white/[0.08] rounded-xl p-4">
                <div className="w-10 h-10 rounded-lg bg-[#84cc16]/10 flex items-center justify-center shrink-0">
                  <Cpu className="w-5 h-5 text-[#84cc16]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-white leading-tight">
                    {project.totalTech || techStack.length}
                  </span>
                  <span className="text-[11px] text-white/40 tracking-wider uppercase font-medium">
                    Total Tech
                  </span>
                </div>
              </div>

              {/* Stat 2: Key Features */}
              <div className="flex items-center gap-4 bg-white/[0.03] border border-white/[0.08] rounded-xl p-4">
                <div className="w-10 h-10 rounded-lg bg-[#84cc16]/10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#84cc16]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-white leading-tight">
                    {project.mainFeatures || (project.features?.length || 4)}
                  </span>
                  <span className="text-[11px] text-white/40 tracking-wider uppercase font-medium">
                    Key Features
                  </span>
                </div>
              </div>
            </div>

            {/* d) Action Buttons */}
            <div className="grid grid-cols-2 gap-4">
              {/* Live Demo */}
              {project.liveDemo ? (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#84cc16] hover:bg-[#72b012] text-[#0a0a0a] text-sm font-semibold rounded-xl py-3 px-6 transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-[0_4px_12px_rgba(132,204,22,0.15)]"
                >
                  {(() => {
                    const label = project.liveDemoLabel || "";
                    const url = project.liveDemo.toLowerCase();
                    if (label.toLowerCase() === "figma" || url.includes("figma.com")) {
                      return (
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0C8.685 0 6 2.685 6 6c0 1.635.66 3.12 1.725 4.2C6.66 11.28 6 12.765 6 14.4c0 3.315 2.685 6 6 6s6-2.685 6-6c0-1.635-.66-3.12-1.725-4.2C17.34 9.12 18 7.635 18 6c0-3.315-2.685-6-6-6z"/>
                        </svg>
                      );
                    }
                    if (label.toLowerCase() === "canva" || url.includes("canva.com")) {
                      return <Layers className="w-4 h-4 shrink-0" />;
                    }
                    return <ExternalLink size={16} />;
                  })()}
                  {project.liveDemoLabel || (project.liveDemo.toLowerCase().includes("figma.com") ? "Figma" : project.liveDemo.toLowerCase().includes("canva.com") ? "Canva" : "Live Demo")}
                </a>
              ) : (
                <div className="flex items-center justify-center gap-2 bg-white/[0.02] border border-white/[0.05] text-white/40 text-sm font-semibold rounded-xl py-3 px-6 cursor-not-allowed">
                  No Live Demo
                </div>
              )}

              {/* GitHub */}
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 bg-transparent text-white text-sm font-semibold rounded-xl py-3 px-6 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <GitBranch size={16} />
                  GitHub Code
                </a>
              ) : (
                <div className="flex items-center justify-center gap-2 bg-white/[0.02] border border-white/[0.05] text-white/40 text-sm font-semibold rounded-xl py-3 px-6 cursor-not-allowed">
                  Private Code
                </div>
              )}
            </div>

            {/* e) Technologies Used */}
            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Terminal size={16} className="text-[#84cc16]" />
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-xs font-medium bg-white/[0.05] border border-white/[0.1] text-white/80 rounded-full px-3.5 py-1.5 transition-colors hover:border-[#84cc16]/35"
                  >
                    {getTechIcon(tech.icon || tech.name)}
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT SIDE COLUMN (Carousel & Key Features) */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-6">
            
            {/* Image Carousel */}
            <div className="flex flex-col gap-4">
              <div 
                className="relative aspect-[16/10] w-full bg-[#111] rounded-2xl border border-[#84cc16]/20 overflow-hidden group/carousel"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {/* Images slide list */}
                <div className="w-full h-full relative">
                  <Image
                    src={imagesList[currentIndex]}
                    alt={`${project.title} screenshot ${currentIndex + 1}`}
                    fill
                    priority
                    className="object-cover transition-opacity duration-300 ease-in-out"
                  />
                </div>

                {/* Left Arrow */}
                {imagesList.length > 1 && (
                  <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0a0a0a]/60 border border-white/10 hover:border-white/30 flex items-center justify-center text-white/80 hover:text-white transition-all opacity-0 group-hover/carousel:opacity-100 backdrop-blur-sm"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft size={20} />
                  </button>
                )}

                {/* Right Arrow */}
                {imagesList.length > 1 && (
                  <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0a0a0a]/60 border border-white/10 hover:border-white/30 flex items-center justify-center text-white/80 hover:text-white transition-all opacity-0 group-hover/carousel:opacity-100 backdrop-blur-sm"
                    aria-label="Next slide"
                  >
                    <ChevronRight size={20} />
                  </button>
                )}
              </div>

              {/* Dot Indicators */}
              {imagesList.length > 1 && (
                <div className="flex items-center justify-center gap-2 mt-1">
                  {imagesList.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentIndex(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        currentIndex === i 
                          ? "w-6 bg-[#84cc16]" 
                          : "w-2 bg-white/30 hover:bg-white/50"
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Key Features Card */}
            {project.features && project.features.length > 0 && (
              <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-4">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Star size={16} className="text-[#84cc16]" fill="#84cc16" />
                  Key Features
                </h3>
                <ul className="flex flex-col gap-3">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs leading-[1.6] text-white/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16] shrink-0 mt-1.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
