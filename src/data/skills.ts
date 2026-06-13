import { Skill, CanvaSkillDetail, VSCodeSkillDetail, GenericSkillDetail } from "@/types";

export const skills: Skill[] = [
  {
    id: "vscode",
    name: "VS Code",
    description: "Primary code editor for web and mobile development.",
    icon: "Code2",
    logo: "/images/skills/vscode.png",
    href: "/skills/vscode",
  },
  {
    id: "xampp",
    name: "XAMPP",
    description: "Local server environment for PHP and MySQL projects.",
    icon: "Server",
    logo: "/images/skills/xampp.svg",
    href: "/skills/xampp",
  },
  {
    id: "figma",
    name: "Figma",
    description: "UI/UX design, prototyping, and design systems.",
    icon: "LayoutTemplate",
    logo: "/images/skills/figma.png",
    href: "/skills/figma",
  },
  {
    id: "capcut",
    name: "CapCut",
    description: "Video editing for social media and creative content.",
    icon: "Film",
    logo: "/images/skills/capcut.svg",
    href: "/skills/capcut",
  },
  {
    id: "github",
    name: "GitHub",
    description: "Version control and collaborative development.",
    icon: "GitBranch",
    logo: "/images/skills/github.svg",
    href: "/skills/github",
  },

  {
    id: "adobe-illustrator",
    name: "Adobe Illustrator",
    description: "Vector graphics, logos, and brand identity design.",
    icon: "PenTool",
    logo: "/images/skills/adobe-illustrator.png",
    href: "/skills/adobe-illustrator",
  },
  {
    id: "adobe-photoshop",
    name: "Adobe Photoshop",
    description: "Photo editing and digital compositing.",
    icon: "Image",
    logo: "/images/skills/adobe-photoshop.png",
    href: "/skills/adobe-photoshop",
  },
];

export const canvaDetail: CanvaSkillDetail = {
  slug: "canva",
  name: "Canva",
  logo: "/images/skills/canva.svg",
  description:
    "Canva is my go-to tool for creating fast, professional visuals for social media, presentations, and marketing materials. I use it to design Instagram posts, event banners, presentation decks, and brand assets with consistent visual identity across all platforms.",
  tags: ["Social Media", "Marketing", "Presentations", "Brand Assets", "Templates", "Visual Design"],
  gallery: [
    "/images/skills/gallery/canva-1.svg",
    "/images/skills/gallery/canva-2.svg",
    "/images/skills/gallery/canva-3.svg",
    "/images/skills/gallery/canva-4.svg",
    "/images/skills/gallery/canva-5.svg",
    "/images/skills/gallery/canva-6.svg",
  ],
  relatedTools: ["Figma", "Adobe Photoshop", "CapCut", "Adobe Illustrator"],
  relatedProjects: [
    "Social Media Template Pack",
    "Event Promotional Materials",
    "Presentation Deck Design",
  ],
};

export const vscodeDetail: VSCodeSkillDetail = {
  slug: "vscode",
  name: "Visual Studio Code",
  logo: "/images/skills/vscode.png",
  description:
    "Visual Studio Code is my primary development environment for building web applications, mobile apps, and backend systems. I configure it with extensions for Laravel, Flutter, and modern JavaScript tooling to maximize productivity.",
  programmingLanguages: ["HTML", "CSS", "JavaScript", "PHP", "Dart", "SQL"],
  frameworks: ["Laravel", "Flutter", "Bootstrap", "Tailwind CSS"],
  tools: ["Git", "GitHub", "Firebase", "MySQL"],
  projects: [
    "IbuSehat",
    "Aplikasi Mobile Workradar",
    "CMS For Martabak MTC",
    "CMS For Petshop",
  ],
};

export const genericSkillDetails: Record<string, GenericSkillDetail> = {
  xampp: {
    slug: "xampp",
    name: "XAMPP",
    logo: "/images/skills/xampp.svg",
    description:
      "XAMPP provides a complete local development stack with Apache, MySQL, PHP, and Perl. I use it to build and test PHP/Laravel applications before deployment, manage local databases, and prototype backend features efficiently.",
    tags: ["Apache", "MySQL", "PHP", "Local Server", "Laravel", "Database"],
    highlights: [
      "Local Laravel project development and testing",
      "MySQL database management with phpMyAdmin",
      "Apache server configuration for PHP apps",
      "Rapid prototyping of CMS backends",
      "Environment setup for team collaboration",
    ],
  },
  figma: {
    slug: "figma",
    name: "Figma",
    logo: "/images/skills/figma.png",
    description:
      "Figma is where I design user interfaces, create interactive prototypes, and build design systems. From wireframes to high-fidelity mockups, Figma bridges the gap between design vision and development implementation.",
    tags: ["UI Design", "UX Design", "Prototyping", "Design Systems", "Wireframing"],
    highlights: [
      "Mobile app UI design for Flutter projects",
      "Web dashboard mockups and prototypes",
      "Component libraries with auto layout",
      "Developer handoff with inspect mode",
      "Collaborative design reviews with teams",
    ],
  },
  capcut: {
    slug: "capcut",
    name: "CapCut",
    logo: "/images/skills/capcut.svg",
    description:
      "CapCut is my tool for creating engaging video content — from short-form social media clips to project showcase reels. I use it to edit tutorials, promotional videos, and creative content with transitions and effects.",
    tags: ["Video Editing", "Social Media", "Motion Graphics", "Content Creation"],
    highlights: [
      "Short-form video content for Instagram and TikTok",
      "Project showcase and demo reels",
      "Tutorial and educational video editing",
      "Event recap and promotional videos",
      "Subtitle and caption integration",
    ],
  },
  github: {
    slug: "github",
    name: "GitHub",
    logo: "/images/skills/github.svg",
    description:
      "GitHub is central to my development workflow. I use it for version control, code reviews, issue tracking, and collaborating on team projects across web and mobile applications.",
    tags: ["Git", "Version Control", "Collaboration", "Open Source", "CI/CD"],
    highlights: [
      "Feature branch workflow with pull requests",
      "Repository management for Laravel and Flutter projects",
      "Issue tracking and project boards",
      "Code review and team collaboration",
      "Documentation with README and wiki pages",
    ],
  },
  "adobe-illustrator": {
    slug: "adobe-illustrator",
    name: "Adobe Illustrator",
    logo: "/images/skills/adobe-illustrator.png",
    description:
      "Adobe Illustrator is my tool for creating scalable vector artwork — logos, icons, illustrations, and brand identity elements that maintain quality at any size.",
    tags: ["Vector Graphics", "Logo Design", "Icons", "Brand Identity", "Illustration"],
    highlights: [
      "Custom logo and icon design",
      "Brand identity packages",
      "Vector illustrations for web and print",
      "SVG export optimized for development",
      "Infographic and diagram creation",
    ],
  },
  "adobe-photoshop": {
    slug: "adobe-photoshop",
    name: "Adobe Photoshop",
    logo: "/images/skills/adobe-photoshop.png",
    description:
      "Adobe Photoshop handles photo retouching, compositing, and visual asset creation. I use it for product images, mockups, and marketing materials that need a polished, photorealistic touch.",
    tags: ["Photo Editing", "Compositing", "Mockups", "Retouching", "Digital Art"],
    highlights: [
      "Product photo retouching for e-commerce",
      "Device mockups for app presentations",
      "Marketing banner and hero image creation",
      "Non-destructive editing workflows",
      "Web-optimized image export",
    ],
  },
};

export function getGenericSkill(slug: string): GenericSkillDetail | undefined {
  return genericSkillDetails[slug];
}
