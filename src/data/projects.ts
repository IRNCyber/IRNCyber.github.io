export type ProjectCategory = "Security" | "Web" | "Community" | "AI";

export type Project = {
  title: string;
  category: ProjectCategory;
  problem: string;
  summary: string;
  role: string;
  stack: string[];
  outcome: string;
  image?: string;
  live?: string;
  source?: string;
  featured?: boolean;
};

// Descriptions and technology stacks are based on each repository's public README.
export const projects: Project[] = [
  {
    title: "IROS — Intelligent Real-time Operating System",
    category: "Web",
    problem: "Explore low-level operating-system development for a 32-bit x86 environment.",
    summary: "A BIOS-bootable 32-bit x86 kernel written in freestanding C, with a small bootloader, protected-mode startup, text console, interrupt handling, and an interactive shell.",
    role: "Repository author",
    stack: ["C", "x86 Assembly", "QEMU", "LLVM", "Operating Systems"],
    outcome: "Public source repository with Windows and Make-based build instructions.",
    source: "https://github.com/IRNCyber/IROS",
    featured: true,
  },
  {
    title: "Tactages Toolkit",
    category: "Security",
    problem: "Bring common network and application security utilities together in one terminal-oriented toolkit.",
    summary: "A Python security toolkit repository covering network discovery, traffic analysis, and web-application testing utilities.",
    role: "Repository author",
    stack: ["Python", "Networking", "Cybersecurity", "CLI"],
    outcome: "Public source repository; review its README and use tools only on systems you own or are authorized to test.",
    source: "https://github.com/IRNCyber/tactages",
    featured: true,
  },
  {
    title: "Go Port Scanner",
    category: "Security",
    problem: "Make TCP and UDP port checks configurable and accessible through a browser interface.",
    summary: "A Go-based port scanner with a web UI, configurable port ranges, concurrency, timeouts, and tabular scan results.",
    role: "Repository author",
    stack: ["Go", "TCP", "UDP", "HTML", "CSS"],
    outcome: "Public source repository with local run instructions.",
    source: "https://github.com/IRNCyber/Port-scanner",
    featured: true,
  },
  {
    title: "Interactive Atomic Structure Visualization",
    category: "AI",
    problem: "Make atomic structure and element information easier to explore interactively.",
    summary: "A React and Three.js experience for exploring 3D atomic models, electron configurations, and element properties.",
    role: "Repository author",
    stack: ["TypeScript", "React", "Three.js", "Tailwind CSS"],
    outcome: "Public source repository with setup instructions and interface screenshots.",
    source: "https://github.com/IRNCyber/Interactive-Atomic-Structure-Visualization",
    featured: true,
  },
  {
    title: "TeachX",
    category: "Community",
    problem: "Support learning workflows for students, teachers, and school administrators.",
    summary: "An Android learning ecosystem with role-based experiences, built using Kotlin and Firebase services.",
    role: "Repository author",
    stack: ["Kotlin", "Android", "MVVM", "Firebase", "Room"],
    outcome: "Public source repository with Android Studio and Firebase setup guidance.",
    source: "https://github.com/IRNCyber/TeachX",
    featured: true,
  },
  {
    title: "PDF to DOCX Converter",
    category: "Web",
    problem: "Provide a straightforward desktop workflow for converting PDF documents into editable DOCX files.",
    summary: "A Python desktop application using Tkinter and pdf2docx, with page selection and a configurable output location.",
    role: "Repository author",
    stack: ["Python", "Tkinter", "pdf2docx"],
    outcome: "Public source repository with installation and usage instructions.",
    source: "https://github.com/IRNCyber/PDF-to-DOCX-Converter",
  },
];
