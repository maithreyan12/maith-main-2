import { SLICED, type SlicedScreen } from "./screenParts";
import resumePdf from "../components/Hero/Maithreyan_D_Resume.pdf";

// ─────────────────────────────────────────────────────────────
// Portfolio data — edit here to update all sections at once
// ─────────────────────────────────────────────────────────────

export const AUTHOR = {
  name: "Maithreyan D",
  shortName: "Maithreyan",
  bio: `<strong>Maithreyan D</strong> is a <strong>Software Developer</strong> specializing in <strong>Full-Stack &amp; Mobile Applications</strong>, currently pursuing a <strong>B.Tech in Information Technology</strong> (2023–2027, <strong>CGPA 8.05 / 10</strong>, no backlogs) at <strong>C. Abdul Hakeem College of Engineering &amp; Technology (CAHCET)</strong>, affiliated with <strong>Anna University</strong>. He builds production mobile apps, web platforms, and cloud backends using <strong>Flutter, Python (FastAPI), PostgreSQL, Docker, React.js, Next.js, TypeScript, Node.js, Firebase, and Supabase</strong>.

He works as the <strong>main developer at PIAX Life Private Limited</strong>, reporting directly to the Founder &amp; CEO and building <strong>3 live company products</strong>—the <strong><a href="https://play.google.com/store/apps/details?id=in.co.piax.app" target="_blank" rel="noopener noreferrer">PIAX App</a></strong>, <strong><a href="https://play.google.com/store/apps/details?id=in.co.piax.console" target="_blank" rel="noopener noreferrer">PIAX Console</a></strong>, and <strong><a href="https://piax.co.in" target="_blank" rel="noopener noreferrer">PIAX Website</a></strong>—along with an end-to-end <strong>IoT Emergency Pad Access</strong> feature from <strong>ESP32 firmware in C</strong> and <strong>MQTT over TLS</strong> to the mobile QR-scan flow.

Overall, Maithreyan has shipped <strong>6 live products</strong>, including <strong>3 Google Play Store apps</strong> (PIAX App, PIAX Console, and the <strong><a href="https://play.google.com/store/apps/details?id=com.mukundhantextile.app" target="_blank" rel="noopener noreferrer">Mugundhan Textile E-Commerce App</a></strong>), as well as <strong><a href="https://infogram26.maithreyan.in" target="_blank" rel="noopener noreferrer">INFogram'26</a></strong> and the <strong><a href="https://technexus.maithreyan.in/" target="_blank" rel="noopener noreferrer">Tech Nexus Pass &amp; Certificate Automation Platform</a></strong>.`,
  email: "maithreyan2006@gmail.com",
  phone: "+91 93427 06675",
  linkedin: "https://www.linkedin.com/in/maithreyan-d-680261412/",
  github: "https://github.com/maithreyan12",
  instagram: "https://www.instagram.com/maithreyan__12?igsh=MTl1NW1xaHJlaGo5bw==",
  cvAsset: resumePdf,
  cvDownloadName: "Maithreyan_D_Resume.pdf",
  profilePic: "/assets/profile-pic.webp",
  aboutPic: "/assets/about-pic.webp",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
] as const;

// ─────────────────────────────────────────────────────────────
// PROFESSIONAL EXPERIENCE
// ─────────────────────────────────────────────────────────────

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  type: string;
  period: string;
  location: string;
  responsibilities: string[];
  tech: string[];
}

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    id: "exp-piax",
    role: "Software Developer",
    company: "PIAX Life Private Limited",
    companyUrl: "https://piax.co.in",
    type: "Part-Time · Stipend",
    period: "Aug 2026 – Present",
    location: "Walajapet, Tamil Nadu",
    responsibilities: [
      "Main developer reporting directly to the Founder and CEO, with 229 commits since Sep 2026 across 3 live company products: the PIAX App, PIAX Console and the PIAX E-Commerce Website.",
      "PIAX App (Flutter, Python FastAPI, PostgreSQL): cycle tracker, product shop with Razorpay checkout, AI health assistants, doctor video calls (WebRTC) and end-to-end encrypted chat.",
      "PIAX Console (Flutter Web & Android, Docker, nginx): internal admin platform with orders desk, sales analytics charts, inventory, vending-machine monitoring, employee daily standups and role-based access control, with PDF/CSV export.",
      "PIAX Website: embedded the Flutter shop into piax.co.in through a secure postMessage bridge, and added SEO (Open Graph, JSON-LD schema, sitemap).",
      "Built the Emergency Pad Access feature end to end: ESP32 firmware in C, MQTT over TLS, a FastAPI backend and a Flutter QR-scan screen that unlocks free pads from IoT vending machines.",
      "Fixed a checkout bug that could charge customers for only part of their order, by validating the total on the server before creating the Razorpay order.",
      "Built Google Sign-In, the app-wide dark theme, cycle insight charts and buyer-verified reviews; secured the platform with JWT, bcrypt, HMAC-hashed phone numbers and private Cloudflare R2 storage.",
    ],
    tech: ["Flutter", "Dart", "Python FastAPI", "SQLAlchemy", "PostgreSQL", "Docker", "nginx", "Cloudflare R2", "ESP32", "MQTT", "WebRTC", "Razorpay"],
  },
  {
    id: "exp-inamigos",
    role: "Web Development Intern",
    company: "InAmigos Foundation",
    type: "Internship",
    period: "May 2026 – Jun 2026",
    location: "Remote",
    responsibilities: [
      "Built responsive React.js interfaces with reusable, state-managed components and cross-browser support.",
      "Implemented component state management patterns, clean UI architecture, and interactive modal dialog systems.",
    ],
    tech: ["React.js", "HTML5", "CSS3", "JavaScript"],
  },
];

// ─────────────────────────────────────────────────────────────
// EDUCATION
// ─────────────────────────────────────────────────────────────

export interface Education {
  id: string;
  institution: string;
  location: string;
  degree: string;
  affiliation: string;
  period: string;
}

export const EDUCATION: Education[] = [
  {
    id: "edu-cahcet",
    institution: "C. Abdul Hakeem College of Engineering & Technology",
    location: "Vellore, Tamil Nadu",
    degree: "B.Tech, Information Technology · CGPA 8.05 / 10 (till 6th sem) · No backlogs",
    affiliation: "Anna University",
    period: "2023 – 2027 (Expected)",
  },
];

// ─────────────────────────────────────────────────────────────
// CERTIFICATES
// ─────────────────────────────────────────────────────────────

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  skills: string[];
  image: string;
  verifyUrl: string;
}

export const CERTIFICATES: Certificate[] = [
  {
    id: "cert-aws-ml-ai-2026",
    title: "Fundamentals of Machine Learning and Artificial Intelligence",
    issuer: "AWS Training & Certification",
    date: "September 20, 2026",
    credentialId: "AWS Training & Certification Completion Certificate",
    skills: ["Machine Learning", "Artificial Intelligence (AI)", "AWS Cloud", "Cloud Computing"],
    image: "/assets/cert-aws-ml.webp",
    verifyUrl: "/assets/Maithreyan-AWS-ML-AI-Certificate.pdf",
  },
  {
    id: "cert-tcs-ion-2025",
    title: "TCS iON Career Edge - Young Professional",
    issuer: "TCS iON (Tata Consultancy Services)",
    date: "Certified: June 2025",
    credentialId: "Cert ID: 119854-26810271-1016",
    skills: ["IT Foundational Skills", "Overview of AI", "Communication & Soft Skills", "Business Etiquette"],
    image: "/assets/cert-tcs-ion.webp",
    verifyUrl: "/assets/Maithreyan_D_4858348.pdf",
  },
  {
    id: "cert-linkedin-genai-2024",
    title: "Career Essentials in Generative AI",
    issuer: "Microsoft and LinkedIn Learning",
    date: "Aug 09, 2024",
    credentialId: "Cert ID: 2c1847e237fe957c960e4bbfe1cbe4dc8cbfa28bab6fa079152dbc992b756599",
    skills: ["Generative AI", "Artificial Intelligence (AI)", "Computer Ethics"],
    image: "/assets/cert-linkedin.webp",
    verifyUrl: "https://www.linkedin.com/learning/certificates/2c1847e237fe957c960e4bbfe1cbe4dc8cbfa28bab6fa079152dbc992b756599",
  },
  {
    id: "cert-inamigos-2026",
    title: "Web Development Internship Certificate",
    issuer: "InAmigos Foundation (Ministry of Corporate Affairs & ISO Certified)",
    date: "June 2026",
    credentialId: "Regd: U85300CT2020NPL010641 | CSR00083159",
    skills: ["Web Development", "Frontend Engineering", "Full-Stack Web", "Responsive Design"],
    image: "/assets/cert-wa0007.webp",
    verifyUrl: "/assets/Maithreyan-Certificate.pdf",
  },
  {
    id: "cert-guvi-2025",
    title: "UI/UX Design Career Workshop Certificate",
    issuer: "GUVI | HCL (GUVI Geek Networks)",
    date: "13 November 2025",
    credentialId: "Cert ID: 0iI6R37E9785g1Gn0Z",
    skills: ["UI/UX Design", "User Experience", "Product Design", "GUVI & HCL"],
    image: "/assets/cert-guvi.webp",
    verifyUrl: "https://www.guvi.in/verify-certificate?id=0iI6R37E9785g1Gn0Z",
  },
];

// ─────────────────────────────────────────────────────────────
// TECHNICAL SKILLS
// ─────────────────────────────────────────────────────────────

export interface TechSkill {
  name: string;
  level?: "Beginner" | "Intermediate" | "Advanced";
  icon?: string;
}

export interface TechCard {
  title: string;
  skills: TechSkill[];
}

export const TECHNICAL_EXPERTISE_CARDS: TechCard[] = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React.js", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Next.js", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
      { name: "Vite", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" },
      { name: "HTML5", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "CSS3", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
      { name: "JavaScript (ES6+)", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "TypeScript", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
      { name: "Tailwind CSS", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Material UI", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/materialui/materialui-original.svg" },
      { name: "Framer Motion", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg" },
      { name: "Responsive UI", level: "Advanced", icon: "/assets/checkmark.png" },
    ],
  },
  {
    title: "Mobile Development",
    skills: [
      { name: "Flutter", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" },
      { name: "Dart", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg" },
      { name: "Android SDK", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg" },
      { name: "iOS Development", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apple/apple-original.svg" },
      { name: "Google Play Store Publishing", level: "Advanced", icon: "/assets/checkmark.png" },
      { name: "State Management", level: "Advanced", icon: "/assets/checkmark.png" },
      { name: "Responsive UI", level: "Advanced", icon: "/assets/checkmark.png" },
      { name: "Firebase Integration", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
    ],
  },
  {
    title: "Backend & Cloud",
    skills: [
      { name: "FastAPI", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
      { name: "SQLAlchemy", level: "Intermediate", icon: "/assets/checkmark.png" },
      { name: "Node.js", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
      { name: "REST APIs", level: "Advanced", icon: "/assets/checkmark.png" },
      { name: "WebSockets", level: "Intermediate", icon: "/assets/checkmark.png" },
      { name: "JWT Authentication", level: "Advanced", icon: "/assets/checkmark.png" },
      { name: "Docker", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
      { name: "nginx", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg" },
      { name: "Cloudflare R2", level: "Intermediate", icon: "/assets/checkmark.png" },
      { name: "Firebase Backend", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
      { name: "Supabase", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" },
      { name: "Vercel", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
      { name: "MySQL", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "MongoDB", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
      { name: "Firebase Firestore", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
    ],
  },
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
      { name: "Python", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "Dart", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg" },
      { name: "JavaScript (ES6+)", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "TypeScript", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
      { name: "SQL", level: "Intermediate", icon: "/assets/checkmark.png" },
      { name: "C", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" },
    ],
  },
  {
    title: "IoT & Integrations",
    skills: [
      { name: "ESP32", level: "Intermediate", icon: "/assets/checkmark.png" },
      { name: "MQTT (TLS)", level: "Intermediate", icon: "/assets/checkmark.png" },
      { name: "WebRTC", level: "Intermediate", icon: "/assets/checkmark.png" },
      { name: "Razorpay", level: "Advanced", icon: "/assets/checkmark.png" },
      { name: "Google Maps", level: "Intermediate", icon: "/assets/checkmark.png" },
      { name: "WhatsApp Business API", level: "Intermediate", icon: "/assets/checkmark.png" },
    ],
  },
  {
    title: "Core Concepts & Tools",
    skills: [
      { name: "OOP & DSA", icon: "/assets/checkmark.png" },
      { name: "DBMS & OS", icon: "/assets/checkmark.png" },
      { name: "Computer Networks", icon: "/assets/checkmark.png" },
      { name: "SDLC & Agile", icon: "/assets/checkmark.png" },
      { name: "Git & GitHub", level: "Advanced", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "Postman", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
      { name: "Figma", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
    ],
  },
];

// Professional skill icon grid
export interface SkillIcon {
  name: string;
  icon: string;
  color: string;
}

export const SKILL_ICONS: SkillIcon[] = [
  { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg", color: "#54c5f8" },
  { name: "Dart", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg", color: "#0175c2" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", color: "#3776ab" },
  { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg", color: "#009688" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg", color: "#4169e1" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg", color: "#2496ed" },
  { name: "nginx", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg", color: "#009639" },
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg", color: "#ed8b00" },
  { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg", color: "#a8b9cc" },
  { name: "React JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", color: "#61dafb" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", color: "#eeeeee" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", color: "#3178c6" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", color: "#f7df1e" },
  { name: "Node JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", color: "#339933" },
  { name: "Express JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg", color: "#eeeeee" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg", color: "#4479a1" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg", color: "#47a248" },
  { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg", color: "#ffca28" },
  { name: "Supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg", color: "#3ecf8e" },
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg", color: "#e34f26" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg", color: "#1572b6" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg", color: "#f05032" },
  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg", color: "#f24e1e" },
  { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg", color: "#007acc" },
];

// ─────────────────────────────────────────────────────────────
// PROJECTS
// ─────────────────────────────────────────────────────────────

export type ProjectGroup = "piax" | "client" | "community";

/** One screen: a single capture, or a full-length page cut into screen-sized slices. */
export type Screen = string | SlicedScreen;

export interface Project {
  id: string;
  title: string;
  image: string;
  githubUrl: string;
  liveUrl: string;
  playStoreUrl?: string;
  description?: string;
  featured?: boolean;
  badge?: string;
  category: string;
  tech: string[];
  /** Organisation the product was built for */
  client: string;
  year: string;
  role: string;
  group: ProjectGroup;
  /** Brand colour used for the showcase glow */
  accent: string;
  highlights: string[];
  /** Real screenshots. Tapping a device moves through them; tall web captures scroll one screen per tap. */
  /** appFirst: open on the phone screens even on a laptop; an App / Web admin switch shows the laptop screens. */
  screens: { laptop?: Screen[]; phones?: Screen[]; webPhone?: boolean; appFirst?: boolean };
  /** Shown instead of a live link when the product is no longer public */
  status?: string;
  /** Still being built: not counted as shipped, shown with a live "in development" badge */
  inProgress?: boolean;
  /** Overrides the device chip's platform label */
  platform?: string;
}

export const PROJECT_GROUPS: { id: "all" | ProjectGroup; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "piax", label: "PIAX Life" },
  { id: "client", label: "Client apps" },
  { id: "community", label: "Events & community" },
];

export const PROJECTS: Project[] = [
  {
    id: "piax-app",
    title: "PIAX App",
    image: "/assets/project-piax-app.webp",
    githubUrl: "",
    liveUrl: "https://piax.co.in",
    playStoreUrl: "https://play.google.com/store/apps/details?id=in.co.piax.app",
    description: "Menstrual health app for PIAX Life: cycle tracker, product shop with Razorpay checkout, AI health assistants, doctor video calls and end-to-end encrypted chat, in Tamil and English.",
    featured: true,
    badge: "LIVE ON PLAY STORE",
    category: "Mobile App",
    tech: ["Flutter", "Python FastAPI", "PostgreSQL", "WebRTC", "ESP32 + MQTT", "Razorpay"],
    client: "PIAX Life Pvt Ltd",
    year: "2026",
    role: "Main developer",
    group: "piax",
    accent: "#13876c",
    highlights: [
      "Period tracker, cycle calendar and insight charts",
      "Pad shop with Razorpay checkout and server-checked totals",
      "AI health assistants and doctor video calls over WebRTC",
      "Emergency Pad Access: scan a QR code to unlock free pads from IoT vending machines",
    ],
    screens: {
      phones: [SLICED.piaxApp1, SLICED.piaxApp2, SLICED.piaxApp3, SLICED.piaxApp4, SLICED.piaxApp5],
      webPhone: true,
    },
  },
  {
    id: "piax-console",
    title: "PIAX Console",
    image: "/assets/project-piax-console.webp",
    githubUrl: "",
    liveUrl: "",
    playStoreUrl: "https://play.google.com/store/apps/details?id=in.co.piax.console",
    description: "The work app PIAX staff use to run the business every day: orders, approvals, stock, vending machines, sales KPIs and team standups, with role-based access.",
    featured: true,
    badge: "LIVE ON PLAY STORE",
    category: "Admin Platform",
    tech: ["Flutter Web", "Android", "Docker", "nginx", "Google Sign-In"],
    client: "PIAX Life Pvt Ltd",
    year: "2026",
    role: "Main developer",
    group: "piax",
    accent: "#0f6f5c",
    highlights: [
      "Orders desk with search, filters and a full status pipeline",
      "Business KPIs and revenue charts by day, month and year",
      "Stock, approvals and vending-machine monitoring",
      "Role-based access with PDF and CSV export",
    ],
    screens: {
      phones: ["/assets/projects/piax-console-1.webp", "/assets/projects/piax-console-2.webp", "/assets/projects/piax-console-3.webp", "/assets/projects/piax-console-4.webp", "/assets/projects/piax-console-5.webp", "/assets/projects/piax-console-6.webp"],
    },
  },
  {
    id: "piax-web",
    title: "PIAX E-Commerce Website",
    image: "/assets/project-piax-web.webp",
    githubUrl: "",
    liveUrl: "https://piax.co.in",
    description: "PIAX Life's live store at piax.co.in. The Flutter shop is embedded through a secure postMessage bridge, with full SEO: Open Graph, JSON-LD schema and a sitemap.",
    featured: true,
    badge: "LIVE WEBSITE",
    category: "Web Platform",
    tech: ["Flutter Web", "Razorpay", "SEO", "JSON-LD", "Cloudflare R2"],
    client: "PIAX Life Pvt Ltd",
    year: "2026",
    role: "Main developer",
    group: "piax",
    accent: "#0f8a6b",
    highlights: [
      "Flutter shop embedded through a secure postMessage bridge",
      "Open Graph, JSON-LD schema and sitemap for search",
      "Find My Pad size guide with home delivery",
      "Responsive on phone, tablet and desktop",
    ],
    screens: {
      laptop: [SLICED.piaxWebDesktop],
      phones: [SLICED.piaxWebMobile],
      webPhone: true,
    },
  },
  {
    id: "sellogram",
    title: "Sellogram",
    image: "/assets/projects/sellogram-1.webp",
    githubUrl: "",
    liveUrl: "",
    description: "A social property marketplace: scroll homes from verified agents, watch video tours, chat or call agents and book site visits, all from one feed. In active development, with a Play Store launch coming.",
    featured: true,
    badge: "IN DEVELOPMENT",
    category: "Real Estate App",
    tech: ["Flutter", "Dart", "FastAPI", "WebSockets", "LiveKit", "go_router"],
    client: "Sellogram",
    year: "2026",
    role: "Sole developer",
    group: "client",
    accent: "#b7792f",
    inProgress: true,
    status: "Play Store launch coming soon",
    highlights: [
      "Instagram-style feed of listings from verified agents, with stories and Buy, Rent and Plots filters",
      "Full-screen video property tours",
      "Book site visits, chat with agents, and audio or video calls (LiveKit)",
      "Post a property in 4 steps, in English and Tamil",
    ],
    screens: {
      phones: ["/assets/projects/sellogram-1.webp", "/assets/projects/sellogram-2.webp", "/assets/projects/sellogram-3.webp", "/assets/projects/sellogram-4.webp", "/assets/projects/sellogram-5.webp"],
    },
  },
  {
    id: "pg-nest",
    title: "PG Nest",
    image: "/assets/projects/pg-nest-1.webp",
    githubUrl: "",
    liveUrl: "https://pgnestapp.web.app",
    description: "A PG and hostel finder for students and working professionals: verified PGs on a live map, Smart Match scores, side-by-side compare and visit booking, plus owner listings and a web admin panel with commission tracking. Android and iOS from one Flutter codebase on Firebase.",
    featured: true,
    badge: "BETA",
    category: "PG Finder App",
    tech: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "MapLibre", "Flutter Web"],
    client: "PG Nest",
    year: "2026",
    role: "Sole developer",
    group: "client",
    accent: "#8e8e96",
    inProgress: true,
    platform: "App + web admin · Beta",
    status: "Android beta · store launch coming soon",
    highlights: [
      "Verified PGs near you on a free live map with rent pins (MapLibre + OpenFreeMap)",
      "Smart Match score, side-by-side compare, reviews and visit booking",
      "Owners list a PG with photos, rooms, food and a map pin",
      "Web admin: verification, reports, announcements and a commission dashboard with charts",
    ],
    screens: {
      laptop: ["/assets/projects/pg-nest-admin-1.webp", "/assets/projects/pg-nest-admin-2.webp", "/assets/projects/pg-nest-admin-3.webp"],
      phones: ["/assets/projects/pg-nest-1.webp", "/assets/projects/pg-nest-2.webp", "/assets/projects/pg-nest-3.webp", "/assets/projects/pg-nest-4.webp", "/assets/projects/pg-nest-5.webp"],
      appFirst: true,
    },
  },
  {
    id: "mugundhan",
    title: "Mugundhan Textile App",
    image: "/assets/project-3.webp",
    githubUrl: "",
    liveUrl: "https://mukundhantextile-c2ed0.firebaseapp.com/#/login",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.mukundhantextile.app",
    description: "Shopping app for a textile and readymade store: sarees, dress materials, kids wear and school uniforms, with secure login, cart, wishlist and live order tracking.",
    featured: true,
    badge: "LIVE ON PLAY STORE",
    category: "E-Commerce App",
    tech: ["Flutter", "Dart", "Firebase", "Supabase"],
    client: "Mugundhan Tex & Readymades",
    year: "2026",
    role: "Sole developer",
    group: "client",
    accent: "#2c4fd6",
    highlights: [
      "Email, mobile OTP and Google sign-in",
      "Category browsing, new drops, wishlist and cart",
      "Real-time order tracking",
      "Admin dashboard with live inventory sync",
    ],
    screens: {
      phones: ["/assets/projects/mugundhan-1.webp", "/assets/projects/mugundhan-2.webp", "/assets/projects/mugundhan-3.webp", "/assets/projects/mugundhan-4.webp"],
    },
  },
  {
    id: "infogram",
    title: "INFogram'26 Portal",
    image: "/assets/infogram26.webp",
    githubUrl: "",
    liveUrl: "https://infogram26.maithreyan.in/",
    description: "Website for CAHCET Dept of IT's national-level technical symposium (16+ events, about 700 students attending, 400+ from other colleges), with online registration and automatic digital passes.",
    featured: true,
    badge: "NATIONAL SYMPOSIUM",
    category: "Event Platform",
    tech: ["Next.js", "React", "Node.js", "Firebase", "QR Passes"],
    client: "CAHCET · Dept of IT",
    year: "2026",
    role: "Architect & lead developer",
    group: "community",
    accent: "#7c3aed",
    highlights: [
      "16+ events, about 700 attendees, 400+ from other colleges",
      "Online registration with automatic QR digital passes",
      "Live countdown, event schedule and My Ticket page",
      "Light and dark themes, built mobile-first",
    ],
    screens: {
      laptop: [SLICED.infogramDesktop],
      phones: [SLICED.infogramMobile],
      webPhone: true,
    },
  },
  {
    id: "technexus",
    title: "Tech Nexus Pass & Certificate Automation",
    image: "/assets/project-technexus.webp",
    githubUrl: "https://github.com/maithreyan12/Tech-Nexus-Community-Project",
    liveUrl: "https://technexus.maithreyan.in/",
    description: "Upload one Excel sheet and one template, and Tech Nexus generates personalised event passes and certificates as PDFs and emails them to hundreds of attendees in one run, with delivery tracking.",
    featured: true,
    badge: "COMMUNITY PLATFORM",
    category: "Automation Platform",
    tech: ["React.js", "TypeScript", "Vite", "Tailwind CSS"],
    client: "Tech Nexus Community",
    year: "2026",
    role: "Sole developer",
    group: "community",
    accent: "#0ea5b7",
    highlights: [
      "Excel attendee upload with name and email mapping",
      "Template editor: upload a certificate design and drag the name into place",
      "Bulk PDF generation and email delivery",
      "Admin dashboard with delivery tracking",
    ],
    screens: {
      laptop: [
        SLICED.technexusDesktop,
        "/assets/projects/technexus-dashboard.webp",
        "/assets/projects/technexus-editor.webp",
        "/assets/projects/technexus-send-certs.webp",
      ],
      phones: [SLICED.technexusMobile],
      webPhone: true,
    },
  },
];

export const ABOUT_CARDS = [
  {
    icon: "/assets/experience.webp",
    iconAlt: "Experience icon",
    heading: "Experience",
    description: "Software Developer\nFull-Stack & Mobile",
  },
  {
    icon: "/assets/education.webp",
    iconAlt: "Education icon",
    heading: "Education",
    description: "B.Tech IT (2023–27)\nCGPA 8.05 · No Backlogs",
  },
] as const;

// Quick navigation menu items (floating sidebar)
export const QUICK_NAV = [
  { label: "Profile", href: "#profile", icon: "profile" },
  { label: "Skills", href: "#skills", icon: "experience" },
  { label: "Experience", href: "#experience", icon: "experience" },
  { label: "Projects", href: "#projects", icon: "projects" },
  { label: "Certificates", href: "#certificates", icon: "projects" },
  { label: "Contact", href: "#contact", icon: "contact" },
] as const;

// Chatbot knowledge base
export const CHATBOT_KB = {
  greetings: ["hello", "hi", "hey", "greetings", "sup", "what's up"],
  contact: {
    triggers: ["email", "contact", "reach", "gmail", "phone", "call", "message"],
    response: `You can contact Maithreyan at:\n📧 Email: maithreyan2006@gmail.com\n📞 Phone: +91 93427 06675\n💼 LinkedIn: linkedin.com/in/maithreyan-d-680261412\n🐙 GitHub: github.com/maithreyan12`,
  },
  skills: {
    triggers: ["skill", "technology", "tech", "know", "language", "framework", "stack", "use", "familiar"],
    response: `Maithreyan's technical skills include:\n\n**Languages & Core:** Java, Python, Dart, JavaScript, TypeScript, SQL, C · OOP, DSA, DBMS, OS, Computer Networks, SDLC & Agile\n\n**Backend & Databases:** FastAPI, SQLAlchemy, Node.js, Express.js, REST APIs, WebSockets, JWT · PostgreSQL, MySQL, MongoDB, Firestore\n\n**Mobile & Web:** Flutter, Android, React.js, Next.js, HTML5, CSS3, Tailwind CSS\n\n**Cloud, DevOps & IoT:** Docker, nginx, Cloudflare R2, Firebase, Supabase, Vercel, Git, Postman, Figma · ESP32, MQTT, WebRTC, Razorpay, Google Maps, WhatsApp Business API`,
  },
  projects: {
    triggers: ["project", "work", "portfolio", "build", "create", "made", "develop", "app", "playstore", "play store", "piax", "console", "mugundhan", "mukundhan", "textile", "technexus", "tech nexus", "sentiment", "fakenews", "infogram", "pg nest", "pgnest", "hostel"],
    response: `Here are Maithreyan's 6 live shipped products:\n\n🩷 **PIAX App** (Live on Google Play Store)\n▶️ https://play.google.com/store/apps/details?id=in.co.piax.app\n\n🛠️ **PIAX Console** (Live on Google Play Store)\n▶️ https://play.google.com/store/apps/details?id=in.co.piax.console\n\n🛒 **PIAX E-Commerce Website** — Live at https://piax.co.in\n\n📱 **Mugundhan Textile E-Commerce App** (Live on Google Play Store)\n▶️ https://play.google.com/store/apps/details?id=com.mukundhantextile.app\n\n🏛️ **INFogram'26 Symposium Platform** — Live at https://infogram26.maithreyan.in\n\n🎟️ **Tech Nexus Automation Platform** — Live at https://technexus.maithreyan.in/\n\nIn beta: 🏠 **PG Nest** — PG and hostel finder for Android and iOS, with a web admin panel. https://pgnestapp.web.app\n\nMore on GitHub: https://github.com/maithreyan12`,
  },
  education: {
    triggers: ["education", "study", "college", "university", "degree", "student", "school", "gpa", "cgpa", "cahcet"],
    response: `Maithreyan is pursuing a **B.Tech in Information Technology** (2023 – 2027) at C. Abdul Hakeem College of Engineering and Technology (Anna University), Vellore — **CGPA 8.05 / 10 (till 6th sem), no backlogs**.`,
  },
  experience: {
    triggers: ["experience", "internship", "job", "work", "career", "year", "piax", "inamigos"],
    response: `Maithreyan's professional experience includes:\n\n🚀 **Software Developer** @ PIAX Life Private Limited (Aug 2026 – Present, part-time with stipend)\nMain developer of 3 live products: the PIAX App, PIAX Console and the PIAX E-Commerce Website, built with Flutter, Python FastAPI, PostgreSQL and Docker. Also built the Emergency Pad Access IoT feature (ESP32 + MQTT).\n\n🎓 **Web Development Intern** @ InAmigos Foundation (May 2026 – Jun 2026)\nBuilt responsive React.js interfaces with reusable, state-managed components and cross-browser support.`,
  },
  cv: {
    triggers: ["cv", "resume", "download", "pdf"],
    response: `You can download Maithreyan's updated CV from the Hero section at the top of the page. Just click the **"Download CV"** button!`,
  },
};
