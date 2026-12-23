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

export const projects: Project[] = [
  {
    title: "AIVD — AI Image Video Detector",
    category: "AI",
    problem: "Assess whether an image or video is likely AI-generated or real using interpretable visual signals.",
    summary: "A baseline detector that extracts noise and residual statistics, FFT frequency anomalies, JPEG blocking artifacts, high-frequency and sharpness proxies, and saturation/clipping ratios. A small PyTorch logistic-regression scorer combines the features into a probability-like score from 0 to 1.",
    role: "Project developer",
    stack: ["Python 3.9+", "OpenCV", "NumPy", "PyTorch", "Docker"],
    outcome: "A feature-based baseline for AI-generated media detection; its score is an estimate, not definitive proof of authenticity.",
    source: "https://github.com/IRNCyber/AIVD",
    featured: true,
  },
  {
    title: "C.A.P.E. — Cryptographic Attribution & Provenance Evidence",
    category: "Security",
    problem: "Explore document distribution with recipient-specific attribution and locally verifiable evidence.",
    summary: "An offline Rust proof of concept for broadcast-encrypt / individually-decrypt document distribution. A recipient decrypts into memory, receives a per-session invisible watermark, signs a record using ML-DSA-65, and commits it to a local hash-chained sled ledger. It includes no runtime networking code or cloud service.",
    role: "Proof-of-concept developer",
    stack: ["Rust", "Cryptography", "ML-DSA-65", "sled", "Digital Watermarking"],
    outcome: "An offline prototype demonstrating a document provenance and evidence workflow.",
    featured: true,
  },
  {
    title: "Go Port Scanner with Web UI",
    category: "Security",
    problem: "Make TCP and UDP port checks configurable and accessible through a browser interface.",
    summary: "A Go-based port scanner with a web UI, custom port ranges, concurrency controls, per-connection timeouts, and detailed open/closed/error results.",
    role: "Project developer",
    stack: ["Go", "TCP/IP", "Concurrency", "HTML", "CSS"],
    outcome: "A configurable local web interface for authorized network diagnostics.",
    source: "https://github.com/IRNCyber/Port-scanner",
    featured: true,
  },
  {
    title: "HuddleUp",
    category: "Community",
    problem: "Help students and teachers share learning resources, find classmates, and coordinate campus activities.",
    summary: "An Android campus app with categorized posts for notes, lectures, questions, and study tips; media and document attachments; profiles, follows, likes, comments and saves; direct and group messaging; short-form video; and campus verification with staff moderation.",
    role: "Collaborative project — contributors: Tarun and Priyanshu",
    stack: ["Android", "Firebase Authentication", "Cloud Firestore", "Supabase Storage"],
    outcome: "Tested APK accompanied by a user guide and technical overview.",
    source: "https://github.com/IRNCyber/HuddleUp",
    featured: true,
  },
  {
    title: "IRNCHAT",
    category: "Security",
    problem: "Enable private, local-range messaging without relying on centralized cloud servers or accounts.",
    summary: "A Wi-Fi/LAN chat system using WebSockets and UDP discovery, with Linux Bluetooth RFCOMM transport support. It uses ephemeral X25519 key agreement, HKDF, ChaCha20-Poly1305 message encryption, and replay protection. Network-layer metadata is not fully hidden, and the design is not a Signal-grade Double Ratchet protocol.",
    role: "Project developer",
    stack: ["Python", "WebSockets", "UDP", "Bluetooth RFCOMM", "X25519", "ChaCha20-Poly1305"],
    outcome: "A local-network E2EE prototype with documented security boundaries.",
    source: "https://github.com/IRNCyber/IRNCHAT",
    featured: true,
  },
  {
    title: "IROS — Intelligent Real-time Operating System",
    category: "Web",
    problem: "Explore low-level operating-system development for a 32-bit x86 environment.",
    summary: "A BIOS-bootable 32-bit x86 kernel written in freestanding C with a small boot-sector loader. The repository documents protected-mode startup, a VGA text console, interrupt and keyboard handling, PS/2 mouse support, memory allocation, and an interactive shell. The broader IROS vision is to investigate responsive, automated system capabilities.",
    role: "Project developer",
    stack: ["C", "x86 Assembly", "QEMU", "LLVM", "Operating Systems"],
    outcome: "A bootable kernel prototype with Windows and Make-based build instructions.",
    source: "https://github.com/IRNCyber/IROS",
    featured: true,
  },
  {
    title: "MCCA",
    category: "Web",
    problem: "Combine a native desktop chat experience with a modern web-based interface.",
    summary: "A Windows desktop chat client with a C11 authentication/core layer and a React + TypeScript interface rendered in a native WebView2 window. The interface can also run in a browser during development; Supabase provides authentication and the PostgreSQL backend.",
    role: "Project developer",
    stack: ["C", "React", "TypeScript", "WebView2", "Supabase", "PostgreSQL"],
    outcome: "A hybrid desktop and browser-development chat client.",
    source: "https://github.com/IRNCyber/MCCA",
  },
  {
    title: "SAGAR-AI — Ship Allocation & Growth Analytics for Rates",
    category: "AI",
    problem: "Give bulk-cargo chartering teams an auditable view of freight outlook, port suitability, timing, and operational risk.",
    summary: "A freight forecasting and charter-planning MVP focused on bulk cargo moving to India's East Coast.",
    role: "Project developer",
    stack: ["Python", "XGBoost", "Forecasting", "Analytics"],
    outcome: "An MVP concept for data-informed freight and charter planning.",
    featured: true,
  },
  {
    title: "Scientific Toolkit Desktop Application",
    category: "AI",
    problem: "Provide students and professionals with an offline environment for scientific exploration and calculations.",
    summary: "A desktop scientific toolkit with an interactive periodic table, element information, mathematical and scientific calculations, graphing tools, Markdown and LaTeX rendering, and offline operation.",
    role: "Project developer",
    stack: ["React", "Electron", "TypeScript", "JavaScript"],
    outcome: "An offline-first desktop application for scientific learning and analysis.",
    source: "https://github.com/IRNCyber/Scientific-Toolkit-Desktop-Application",
  },
  {
    title: "Tactages Toolkit",
    category: "Security",
    problem: "Bring common network reconnaissance and application-security utilities into one toolkit.",
    summary: "A Python cybersecurity toolkit integrating workflows and utilities associated with Nmap, Metasploit, Wireshark, Hydra, Tshark, net-tools, Netcat, John the Ripper, SQLMap, Nikto, and Burp Suite. Use only against systems for which you have explicit authorization.",
    role: "Project developer",
    stack: ["Python", "Penetration Testing", "Network Security", "Web Security"],
    outcome: "A consolidated toolkit for authorized security testing and learning.",
    source: "https://github.com/IRNCyber/tactages",
  },
  {
    title: "TeachX",
    category: "Community",
    problem: "Support learning workflows for students, teachers, and school administrators.",
    summary: "A role-based Android learning ecosystem built with Kotlin and MVVM, using Firebase Authentication, Firestore, Storage, Cloud Messaging, XML/Material Components, Hilt dependency injection, and Room for offline caching.",
    role: "Project developer",
    stack: ["Kotlin", "Android", "MVVM", "Hilt", "Firebase", "Room"],
    outcome: "An Android learning platform foundation with role-based experiences and offline caching.",
    source: "https://github.com/IRNCyber/TeachX",
  },
];
