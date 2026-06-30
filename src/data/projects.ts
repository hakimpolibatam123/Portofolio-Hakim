import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "ibusehat",
    title: "IbuSehat Mobile App",
    description:
      "A comprehensive health monitoring application designed for maternal wellness. IbuSehat provides real-time health tracking, pregnancy milestone monitoring, nutritional plans, and push notifications for checkup schedules. It connects pregnant mothers with health resources and monitors vitals regularly.",
    image: "/images/projects/ibusehat.png",
    images: [
      "/images/projects/ibusehat.png",
      "/images/projects/taskmanager.svg",
      "/images/projects/workradar.png"
    ],
    tags: ["Flutter", "Firebase", "Dart"],
    tool: "vscode,figma",
    githubUrl: "https://github.com/example/ibusehat",
    github: "https://github.com/example/ibusehat",
    liveDemo: "https://www.figma.com/design/N0GTOX7cddIYzcAzC3UDyl/Untitled?node-id=0-1&t=beC7gHJDTiJ9sV1f-1",
    liveDemoLabel: "Figma",
    techStack: [
      { name: "Flutter", icon: "flutter" },
      { name: "Dart", icon: "dart" },
      { name: "Firebase", icon: "firebase" },
      { name: "Android", icon: "android" },
      { name: "Git", icon: "github" }
    ],
    features: [
      "Real-time vital signs and health metrics tracking",
      "Interactive pregnancy milestone timeline and tracker",
      "Personalized nutrition plan and daily supplement logging",
      "Automated push notifications for doctor checkups",
      "Secure user authentication and data encryption"
    ],
    totalTech: 8,
    mainFeatures: 5
  },
  {
    id: "workradar",
    title: "WorkRadar Mobile App",
    description:
      "A mobile workforce management and task tracking application designed to coordinate distributed teams. WorkRadar features real-time GPS location tracking, task assignments, instant progress reporting, offline sync capability, and detailed supervisor dashboards.",
    image: "/images/projects/workradar.png",
    images: [
      "/images/projects/workradar.png",
      "/images/projects/taskmanager.svg",
      "/images/projects/ibusehat.png"
    ],
    tags: ["Flutter", "Laravel", "MySQL"],
    tool: "vscode,figma",
    githubUrl: "https://github.com/example/workradar",
    github: "https://github.com/example/workradar",
    liveDemo: "https://www.figma.com/design/0f63V0BhUTlzyvJI69sDQT/PBL-315?node-id=4002-528&t=n5lwqjamvseFcCji-1",
    liveDemoLabel: "Figma",
    techStack: [
      { name: "Flutter", icon: "flutter" },
      { name: "Dart", icon: "dart" },
      { name: "Laravel", icon: "laravel" },
      { name: "MySQL", icon: "mysql" },
      { name: "API Integration", icon: "api" }
    ],
    features: [
      "GPS tracking and location-based check-ins",
      "Task assignment with priority queues and status boards",
      "Offline mode with automated local database synchronization",
      "Real-time activity feed and direct supervisor alerts",
      "Exportable monthly attendance and task completion reports"
    ],
    totalTech: 9,
    mainFeatures: 6
  },
  {
    id: "martabak-mtc",
    title: "CMS for Martabak MTC",
    description:
      "A robust custom content management system built specifically for Martabak MTC restaurant. The platform enables administrators to manage digital menus, update pricing, process online reservations, track sales analytics, and manage client feedback in real-time.",
    image: "/images/projects/martabak.png",
    images: [
      "/images/projects/martabak.png",
      "/images/projects/restaurant.svg",
      "/images/projects/ecommerce.svg"
    ],
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    tool: "vscode,figma",
    liveUrl: "https://martabak-mtc.example.com",
    liveDemo: "https://www.figma.com/design/l49BpVSJ5sDVNcQPV8dLEH/Untitled?node-id=0-1&m=dev&t=qKyOaAYa3AnRWkUK-1",
    liveDemoLabel: "Figma",
    github: "https://github.com/example/martabak-mtc",
    techStack: [
      { name: "Laravel", icon: "laravel" },
      { name: "PHP", icon: "php" },
      { name: "MySQL", icon: "mysql" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "Figma", icon: "figma" }
    ],
    features: [
      "Dynamic menu management with category grouping",
      "Order status tracking system for kitchen and staff",
      "Comprehensive sales and revenue analytical charts",
      "Online customer reservation and table assignment booking",
      "Responsive design optimized for both desktop and tablet"
    ],
    totalTech: 7,
    mainFeatures: 5
  },
  {
    id: "petshop-cms",
    title: "CMS for Petshop",
    description:
      "An all-in-one administration and content management system for a modern pet care shop. It streamlines inventory management, pet boarding bookings, grooming service scheduling, invoice generation, and customer profile records.",
    image: "/images/projects/petshop.png",
    images: [
      "/images/projects/petshop.png",
      "/images/projects/ecommerce.svg",
      "/images/projects/taskmanager.svg"
    ],
    tags: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    tool: "vscode,figma",
    githubUrl: "https://github.com/example/petshop-cms",
    github: "https://github.com/example/petshop-cms",
    liveDemo: "https://www.figma.com/design/MvX4DhnInILdVh61hUNM9w/MiaWoof-PetShop?node-id=0-1&t=jQUXYD5w0RKXF5Ua-1",
    liveDemoLabel: "Figma",
    techStack: [
      { name: "Laravel", icon: "laravel" },
      { name: "PHP", icon: "php" },
      { name: "MySQL", icon: "mysql" },
      { name: "Tailwind CSS", icon: "css" },
      { name: "Figma", icon: "figma" }
    ],
    features: [
      "Real-time stock alert system for pet products",
      "Grooming appointment planner and scheduler",
      "Pet boarding capacity tracking and check-in system",
      "PDF billing receipt and invoice automated generator",
      "Customer contact history and pet health logs"
    ],
    totalTech: 8,
    mainFeatures: 5
  },
  {
    id: "sikerma",
    title: "Sikerma 1.0",
    description:
      "Modern popup website design for Sikerma Polibatam - a collaborative work information system. Features elegant interface, responsive design, and easy customization for managing collaboration data at Politeknik Negeri Batam.",
    image: "/images/projects/sikerma.png",
    images: [
      "/images/projects/sikerma.png"
    ],
    tags: ["Web Design", "Figma", "VS Code"],
    tool: "vscode,figma",
    liveDemo: "https://www.figma.com/design/LCyipclEqaWZshxuDAKxkm/Untitled?node-id=0-1&t=CYtnGaiD8Hg4pGsU-1",
    liveDemoLabel: "Figma",
    github: "https://github.com/example/sikerma",
    techStack: [
      { name: "Figma", icon: "figma" },
      { name: "VS Code", icon: "vscode" },
      { name: "HTML/CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" }
    ],
    features: [
      "Modern and clean popup design interface",
      "Responsive layout for desktop and mobile devices",
      "Easy to customize with modular components",
      "High performance with optimized assets",
      "Dashboard with collaboration statistics",
      "User-friendly navigation and information architecture"
    ],
    totalTech: 4,
    mainFeatures: 6
  },
  {
    id: "poster-martabak-pbl",
    title: "Poster Pemasaran PBL CMS For Martabak",
    description:
      "Desain poster promosi visual untuk produk Martabak Lumer Telur sebagai bagian dari project PBL CMS Martabak MTC. Poster menampilkan highlight fitur utama aplikasi mobile dan web dengan kombinasi warna kontras kuning-hitam untuk meningkatkan daya tarik visual dan konversi pemasaran.",
    image: "/images/projects/Martabak Lumer Telur 1.png",
    images: [
      "/images/projects/Martabak Lumer Telur 1.png"
    ],
    tags: ["Photoshop", "Design", "Poster", "Marketing"],
    tool: "adobe-photoshop",
    techStack: [
      { name: "Adobe Photoshop", icon: "photoshop" }
    ],
    features: [
      "Desain promosi visual produk Martabak Lumer Telur",
      "Highlight fitur utama sistem aplikasi mobile dan web",
      "Kombinasi warna kontras kuning-hitam untuk meningkatkan engagement",
      "Layout poster informatif dengan pencantuman identitas tim pengembang",
      "Typography modern untuk keterbacaan maksimal"
    ],
    totalTech: 1,
    mainFeatures: 5
  }
];
