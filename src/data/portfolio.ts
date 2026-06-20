export const personalInfo = {
  name: "Ajay Kumar Josyula",
  title: "Full Stack Developer",
  subtitle: "React & React Native Specialist",
  email: "ak961421@gmail.com",
  phone: "+91 8985990834",
  location: "Andhra Pradesh, India",
  linkedin: "https://www.linkedin.com/in/ajay-kumar-josyula-505227b2/",
  github: "https://github.com/ajaykumartech",
  experience: "4+",
  summary:
    "Full Stack Developer with over 4 years of experience delivering robust, scalable web and mobile applications. Expertise spans React.js, React Native, Node.js, and .NET, with a strong command over modern frontend architectures, RESTful APIs, cloud deployment, and AI integrations.",
};

export const skills = [
  {
    category: "Frontend",
    icon: "🎨",
    items: [
      "React.js",
      "React Native",
      "Next.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Redux",
      "Material UI",
      "Tailwind CSS",
      "i18n",
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    items: ["Node.js", "Express.js", "ASP.NET (C#)", "Java (Spring Boot)"],
  },
  {
    category: "Databases",
    icon: "🗄️",
    items: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    category: "Cloud & DevOps",
    icon: "☁️",
    items: [
      "Azure (VPS Deployment)",
      "Azure Communication Services",
      "Heroku",
      "GoDaddy",
      "Git",
      "CI/CD",
      "GitHub Workflows",
      "Firebase",
    ],
  },
  {
    category: "AI & Emerging Tech",
    icon: "🤖",
    items: [
      "AI Model Integrations",
      "MCP Server",
      "Custom AI Pipelines",
      "Super Memory",
      "LLM Orchestration",
      "Agentic Workflows",
      "Azure AI Services",
      "Voice AI (Calling Bots)",
    ],
  },
  {
    category: "Tools",
    icon: "🛠️",
    items: ["VS Code", "Jira", "Confluence", "Storybook", "Postman"],
  },
  {
    category: "Testing",
    icon: "🧪",
    items: ["Jest", "React Testing Library"],
  },
];

export const projects = [
  {
    id: 0,
    title: "AI-Powered Insurance Portal — Calling & Automation",
    description:
      "Extended an insurance platform with end-to-end AI automation: integrated LLM models to handle suspect outreach via AI-driven calling, built an MCP server to orchestrate multi-step insurance workflows, and deployed custom AI agents with Super Memory on Azure VPS for persistent context across sessions.",
    tech: ["Azure Communication Services", "MCP Server", "LLM / AI Models", "Super Memory", "Azure VPS", "Next.js", ".NET Core"],
    icon: "🤖",
    color: "#00d4ff",
    badge: "Latest",
    highlights: [
      "AI calling bot via Azure Communication Services to contact suspects",
      "MCP server automating multi-step insurance workflows end-to-end",
      "Custom AI agent with Super Memory for persistent session context",
      "LLM model integration wired into the existing insurance portal",
      "Full deployment on Azure VPS with CI/CD pipeline",
    ],
  },
  {
    id: 1,
    title: "Insurance Quote & Underwriting System",
    description:
      "Automated broker-to-underwriter workflows with multi-role dashboards for brokers, underwriters, and admins. Built modules for lead tracking, quote generation, document sharing, and chat-based collaboration.",
    tech: ["Next.js", ".NET Core (C#)", "PostgreSQL"],
    icon: "🏦",
    color: "#6c63ff",
    badge: "",
    highlights: [
      "Multi-role dashboard (brokers, underwriters, admins)",
      "Lead tracking & quote generation",
      "Chat-based collaboration & notifications",
    ],
  },
  {
    id: 2,
    title: "Bet Master Mobile App & CRM",
    description:
      "Secure P2P betting platform with full admin control. Built cross-platform app with token-based authentication and a CRM dashboard to track game usage, payments, and users.",
    tech: ["React Native", "Node.js", "REST APIs", "Material UI"],
    icon: "🎮",
    color: "#a855f7",
    badge: "",
    highlights: [
      "Cross-platform mobile app",
      "Token-based authentication",
      "CRM dashboard with feature flags",
    ],
  },
  {
    id: 3,
    title: "Healthcare Service Finder Portal",
    description:
      "Multilingual web portal connecting patients to multi-specialty healthcare services. Features doctor/service filters, appointment booking, and mobile-responsive SEO-ready design.",
    tech: ["React.js", "i18n", "GoDaddy"],
    icon: "🏥",
    color: "#10b981",
    badge: "",
    highlights: [
      "Multilingual (i18n) support",
      "Appointment booking system",
      "Mobile responsive & SEO ready",
    ],
  },
  {
    id: 4,
    title: "E-Commerce MVP Mobile App",
    description:
      "Full-featured mobile shopping app with login, product listing, order tracking, payment summary screens, and profile management built with React Native and Firebase.",
    tech: ["React Native", "Firebase", "Context API"],
    icon: "🛒",
    color: "#f59e0b",
    badge: "",
    highlights: [
      "Product listing & order tracking",
      "Firebase authentication",
      "Reusable UI component library",
    ],
  },
  {
    id: 5,
    title: "Construction Connectivity Platform",
    description:
      "Responsive web platform for field teams and managers to upload and categorize on-site images with REST APIs for photo metadata storage, user-based access control, and dynamic filtering.",
    tech: ["React.js", "Node.js", "MongoDB", "Heroku"],
    icon: "🏗️",
    color: "#ef4444",
    badge: "",
    highlights: [
      "On-site image upload & categorization",
      "User-based access control",
      "Dynamic filtering & secure sharing",
    ],
  },
  {
    id: 6,
    title: "Ultimate's Roofing App & Admin Panel",
    description:
      "Mobile app for a roofing company streamlining customer quote requests and job updates. Includes an admin dashboard with real-time push alerts and Firebase authentication.",
    tech: ["React Native", "Spring Boot", "MySQL", "Firebase"],
    icon: "🏠",
    color: "#8b5cf6",
    badge: "",
    highlights: [
      "Customer quote requests & updates",
      "Real-time push notifications",
      "Firebase auth & API orchestration",
    ],
  },
];

export const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "7+", label: "Projects Delivered" },
  { value: "5", label: "Industries Served" },
  { value: "20+", label: "Technologies Used" },
];
