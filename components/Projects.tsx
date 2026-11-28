"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { Github, Star, ArrowUpRight, X, ChevronLeft, ZoomIn } from "lucide-react";

const categories = [
  "All",
  "AI & Research",
  "Software Engineering",
  "Technical Writing",
] as const;

type Project = {
  title: string;
  fullTitle?: string;
  subtitle?: string;
  category: string;
  status: string;
  image: string | null;
  description: string;
  highlights?: {
    title: string;
    items: { label: string; text: string }[];
  };
  practices?: {
    title: string;
    items: string[];
  };
  takeaway?: {
    title: string;
    paragraphs: string[];
  };
  techGroups?: { group: string; items: string[] }[];
  tags: string[];
  github: string | null;
  githubLinks?: { label: string; url: string }[];
  live: string | null;
  featured: boolean;
  color: string;
};

const projects: Project[] = [
  {
    title: "01. IoT-Enabled Explainable for Risk Prediction of Diabetic Foot Ulcers",
    fullTitle:
      "IoT-Enabled Explainable Risk Prediction of Diabetic Foot Ulcers Using Thermal Imaging and Clinical Data",
    subtitle: "Final-Year Undergraduate Research Project | Uva Wellassa University",
    category: "AI & Research",
    status: "In Progress",
    image: "/untitle54.png",
    description:
      "Working on the design and development of an IoT-enabled intelligent system for early diabetic foot ulcer (DFU) risk prediction by integrating plantar thermal imaging, patient clinical data, and Explainable Artificial Intelligence (XAI).",
    highlights: {
      title: "Key Research Contributions",
      items: [
        {
          label: "IoT System Design",
          text: "Designing an IoT-based thermal imaging acquisition system that integrates infrared thermal imaging hardware with an appropriate computing platform for capturing and processing plantar thermograms under standardized conditions.",
        },
        {
          label: "Hardware–Software Integration",
          text: "Exploring the integration of thermal imaging sensors, computing hardware, and software components to establish a connected data acquisition pipeline for collecting, processing, and transferring plantar thermal data.",
        },
        {
          label: "Thermal Image Acquisition",
          text: "Designing a standardized image acquisition workflow to capture plantar temperature distributions of both feet, supporting the analysis of temperature patterns and differences between corresponding foot regions.",
        },
        {
          label: "Multimodal Data Integration",
          text: "Investigating machine learning approaches that combine IoT-acquired plantar thermal images with structured patient clinical and demographic data to improve DFU risk prediction.",
        },
        {
          label: "Explainable AI Integration",
          text: "Incorporating Explainable AI techniques, including SHAP and Grad-CAM, to interpret clinical feature contributions and important thermal image regions influencing model predictions.",
        },
        {
          label: "IoT–AI System Integration",
          text: "Working towards integrating the trained prediction model with the IoT platform to establish an end-to-end intelligent system connecting thermal data acquisition, data processing, risk prediction, and explainable outputs.",
        },

      ],
    },
    techGroups: [
      {
        group: "AI & Machine Learning",
        items: [
          "Machine Learning",
          "Deep Learning",
          "Multimodal Learning",
          "Explainable AI with SHAP and and Grad-CAM",
        ],
      },
      {
        group: "Software & Data Processing",
        items: [
          "Python",
          "OpenCV",
          "TensorFlow / PyTorch",
          "Data Processing",
          "Model Integration",
        ],
      },
    ],
    tags: ["IoT", "Explainable AI (XAI)", "Machine Learning", "SHAP", "Grad-CAM"],
    github: null,
    live: null,
    featured: true,
    color: "blue",
  },
  {
    title: "02. DriveLux",
    fullTitle: "Rental Car Management System for Shan Enterprises (DriveLux)",
    subtitle: "Third-Year Group Project | Full-Stack Web Application Development",
    category: "Software Engineering",
    status: "Completed",
    image: "/drivelux.png",
    description:
      "Collaborated in designing and developing a comprehensive, web-based Rental Car Management System for Shan Enterprises, aimed at digitizing and streamlining traditional vehicle rental operations. The platform provides a centralized solution for managing the complete vehicle rental lifecycle, connecting administrators, customers, and drivers through role-based interfaces. It addresses operational challenges involving vehicle availability, reservation coordination, driver allocation, payment processing, and rental record management through an integrated and user-friendly digital platform.",
    highlights: {
      title: "Key Features & System Capabilities",
      items: [
        {
          label: "Role-Based Authentication & Authorization",
          text: "Implemented secure user authentication and role-based access control to support separate access privileges for administrators, customers, and drivers.",
        },
        {
          label: "Vehicle Management",
          text: "Developed vehicle management functionalities with advanced search and filtering options, enabling customers to explore available vehicles based on their requirements.",
        },
        {
          label: "Reservation & Booking Management",
          text: "Implemented online vehicle reservation workflows and booking management functionalities to streamline the rental process.",
        },
        {
          label: "Driver Management",
          text: "Integrated driver registration, availability management, and booking request handling to coordinate driver assignments.",
        },
        {
          label: "Payment Management",
          text: "Incorporated online payment processing and payment status tracking to facilitate rental transactions.",
        },
        {
          label: "AI-Based Vehicle Recommendation",
          text: "Integrated a Python-based AI recommendation component to provide vehicle suggestions and enhance the customer selection experience.",
        },
        {
          label: "Intelligent Budget Estimation",
          text: "Developed a budget estimation feature considering vehicle selection, travel destination, distance, and rental duration to help customers estimate rental expenses.",
        },
        {
          label: "Customer Engagement",
          text: "Implemented customer booking history, reviews, ratings, and email notification functionalities to improve communication and user experience.",
        },
        {
          label: "Vehicle Maintenance Management",
          text: "Incorporated maintenance record management to support vehicle servicing and operational record tracking.",
        },
        {
          label: "Administrative Dashboard",
          text: "Developed a centralized administration interface for overseeing vehicle management, bookings, users, drivers, payments, and other rental operations.",
        },
      ],
    },
    practices: {
      title: "Technical Implementation & Engineering Practices",
      items: [
        "Developed the frontend using React.js and Tailwind CSS, creating responsive and user-friendly interfaces.",
        "Implemented backend services using ASP.NET Core, supporting application business logic and RESTful API communication.",
        "Utilized PostgreSQL for structured data storage and relational database management.",
        "Integrated a Python-based AI component for vehicle recommendation functionality.",
        "Utilized Microsoft Azure for cloud storage integration.",
        "Used Swagger / OpenAPI for API documentation, exploration, and testing.",
        "Applied Git and GitHub for version control and collaborative development.",
        "Followed the Agile Scrum methodology, organizing development into five sprints with incremental feature implementation, continuous testing, and iterative improvements.",
      ],
    },
    techGroups: [
      {
        group: "Full-Stack Development",
        items: ["React.js", "Tailwind CSS", "ASP.NET Core", "REST APIs"],
      },
      {
        group: "Database & Cloud",
        items: ["PostgreSQL", "Microsoft Azure"],
      },
      {
        group: "AI Integration",
        items: ["Python", "AI-Based Recommendation"],
      },
      {
        group: "Development & Collaboration",
        items: ["Git", "GitHub", "Swagger", "Agile Scrum", "Team Collaboration"],
      },
    ],
    tags: ["React.js", "Tailwind CSS", "ASP.NET Core", "PostgreSQL", "Python", "Azure"],
    github: null,
    githubLinks: [
      { label: "Admin", url: "https://github.com/SandunPushpika/ShanEnterprises-Admin" },
      { label: "Backend", url: "https://github.com/SandunPushpika/ShanEnterprises-Backend" },
      { label: "Frontend", url: "https://github.com/SandunPushpika/ShanEnterprises-Customer" },
    ],
    live: null,
    featured: true,
    color: "violet",
  },
  {
    title: "03. AgriLink",
    fullTitle: "AgriLink: A Global Agricultural Marketplace",
    subtitle:
      "Second-Year Group Project | Uva Wellassa University",
    category: "Software Engineering",
    status: "Completed",
    image: "/agrilink.png",
    description:
      "AgriLink is a web-based agricultural marketplace designed to empower farmers and agricultural sellers by connecting them directly with buyers in local and international markets. Our vision was to create a digital platform that bridges the gap between agriculture and technology, making agricultural product trading more accessible, transparent, and efficient. By bringing buyers and sellers together in one platform, AgriLink aims to simplify product discovery, improve trading experiences, and create new opportunities for agricultural businesses to reach a wider market.",
    highlights: {
      title: "Key Features & Innovations",
      items: [
        {
          label: "Customizable Agricultural Product Listings",
          text: "Enables sellers to create and manage product listings with flexible product details, providing buyers with a convenient product discovery experience.",
        },
        {
          label: "Seller Wallet & Financial Dashboard",
          text: "Provides sellers with a centralized wallet dashboard featuring financial analytics and commission handling to help monitor marketplace transactions.",
        },
        {
          label: "Integrated Shopping Cart & Payment Processing",
          text: "Allows buyers to manage selected products in one place and complete purchases through an integrated payment process.",
        },
        {
          label: "Review & Rating System",
          text: "Encourages transparency and builds trust between buyers and sellers through customer feedback and product ratings.",
        },
        {
          label: "Administrative Dashboard",
          text: "Supports efficient platform administration through centralized monitoring, user management, and content management functionalities.",
        },
        {
          label: "Real-Time Notification System",
          text: "Keeps users informed about important platform activities and updates, improving communication and user engagement.",
        },
        {
          label: "Community & Knowledge-Sharing Section",
          text: "Introduces a space for farmers and agricultural enthusiasts to share knowledge, exchange ideas, and encourage collaboration within the agricultural community.",
        },
        {
          label: "User-Friendly & Secure Platform",
          text: "Focuses on providing an accessible and reliable experience for different user roles while supporting essential marketplace operations.",
        },
      ],
    },
    techGroups: [
      {
        group: "Frontend",
        items: ["React.js (Vite)", "Tailwind CSS"],
      },
      {
        group: "Backend & Database",
        items: ["PHP", "MySQL"],
      },
      {
        group: "Design & Collaboration",
        items: ["Figma", "GitHub"],
      },
    ],
    takeaway: {
      title: "What We Gained From This Project",
      paragraphs: [
        "Working on AgriLink was a valuable opportunity to apply our academic knowledge to a practical software engineering challenge. Throughout the development process, we gained experience in collaborative software development, frontend and backend integration, database management, user interface design, and version control.",
        "More importantly, this project helped us understand how technology can be used to address real-world challenges and create meaningful solutions for traditional industries such as agriculture.",
      ],
    },
    tags: ["React.js (Vite)", "Tailwind CSS", "PHP", "MySQL", "Figma", "GitHub"],
    github: "https://github.com/Nazik2020/Agrilink-Agri-Marketplace",
    live: null,
    featured: true,
    color: "slate",
  },
  {
    title: "04. The Rise of Agentic AI",
    fullTitle: "The Rise of Agentic AI",
    subtitle: "Technical Article | Artificial Intelligence",
    category: "Technical Writing",
    status: "Published",
    image: "/article.png",
    description:
      "Explored the evolution of Artificial Intelligence through a comprehensive technical article on Agentic AI, focusing on how intelligent agents move beyond traditional prompt-based interactions to perform autonomous, goal-oriented tasks through reasoning, planning, decision-making, and tool execution.",
    highlights: {
      title: "Article Scope & Key Insights",
      items: [
        {
          label: "Architecture & Core Components",
          text: "Examines the theoretical foundations, architecture, and core components of Agentic AI systems, including Large Language Models (LLMs), memory systems, planning mechanisms, Retrieval-Augmented Generation (RAG), and external tool integrations.",
        },
        {
          label: "Agent Types & Industry Applications",
          text: "Explores different types of intelligent agents, compares Agentic AI with traditional AI approaches, and highlights real-world applications across 12 industry domains.",
        },
        {
          label: "Multi-Agent Systems & Emerging Protocols",
          text: "Investigates Multi-Agent Systems, collaborative agent orchestration, key technical challenges, responsible AI practices, and emerging technologies such as Model Context Protocol (MCP) and Agent2Agent (A2A).",
        },
      ],
    },
    techGroups: [
      {
        group: "Key Topics",
        items: [
          "Agentic AI",
          "Intelligent Agents",
          "LLMs",
          "Multi-Agent Systems",
          "RAG",
          "AI Architecture",
          "Autonomous Systems",
          "MCP",
          "A2A",
        ],
      },
      {
        group: "Tech Stack",
        items: ["React.js", "Vercel"],
      },
    ],
    tags: ["Agentic AI", "LLMs", "Multi-Agent Systems", "RAG", "React.js", "Vercel"],
    github: "https://github.com/Chathu-P/Agentic-AI-Article",
    live: "https://agentic-ai-article.vercel.app/",
    featured: false,
    color: "blue",
  },
  {
    title: "05. AgriSense – Intelligent Crop Decision Platform",
    fullTitle: "AgriSense – Intelligent Crop Decision Platform",
    subtitle: "Ongoing Project | AI / Machine Learning & Full-Stack Development",
    category: "AI & Research",
    status: "In Progress",
    image: "/agrisense.png",
    description:
      "AgriSense is a software-based intelligent crop decision platform designed to support farmers in making informed agricultural decisions through machine learning and data-driven insights. By analysing factors such as nitrogen, phosphorus, potassium, temperature, humidity, soil pH, and rainfall, the platform recommends suitable crops alongside irrigation advisory, weather monitoring, and agricultural risk alerts.",
    highlights: {
      title: "Key Features",
      items: [
        {
          label: "Intelligent Crop Recommendation",
          text: "Uses machine learning to recommend suitable crops based on soil nutrients and environmental conditions.",
        },
        {
          label: "Irrigation Advisory",
          text: "Provides rule-based irrigation recommendations to support efficient water management.",
        },
        {
          label: "Weather Monitoring",
          text: "Integrates external weather API services to provide relevant weather information.",
        },
        {
          label: "Agricultural Risk Alerts",
          text: "Provides alerts to help farmers stay informed about potentially unfavourable agricultural conditions.",
        },
        {
          label: "User Authentication",
          text: "Supports secure user registration and login using JWT-based authentication and password hashing.",
        },
        {
          label: "Modular Architecture",
          text: "Organizes backend functionality into independent modules to improve maintainability, scalability, and code organization.",
        },
      ],
    },
    practices: {
      title: "Machine Learning Approach",
      items: [
        "Uses the Kaggle Crop Recommendation Dataset containing approximately 2,200 records across 22 crop classes.",
        "Compares multiple classification algorithms: Decision Tree, Random Forest, K-Nearest Neighbors (KNN), Support Vector Machine (SVM), and Gradient Boosting.",
        "Selects the best-performing model based on evaluation results, saves it using Joblib, and integrates it into the FastAPI backend for crop predictions.",
      ],
    },
    techGroups: [
      {
        group: "Frontend",
        items: ["React.js", "Vite", "Tailwind CSS"],
      },
      {
        group: "Backend, Database & Auth",
        items: ["Python", "FastAPI", "SQLite", "SQLAlchemy", "JWT", "Password Hashing"],
      },
      {
        group: "Machine Learning & Services",
        items: ["Scikit-learn", "Pandas", "NumPy", "Joblib", "Weather API"],
      },
      {
        group: "Development Tools",
        items: ["Git", "GitHub", "Postman", "VS Code"],
      },
    ],
    tags: ["React.js", "FastAPI", "Python", "Scikit-learn", "Tailwind CSS", "SQLAlchemy"],
    github: null,
    live: null,
    featured: true,
    color: "violet",
  },
  {
    title: "06. Pet Sitting Application",
    fullTitle: "Pet Sitting Application – Pet Care & Sitter Booking Platform",
    subtitle: "Mobile Application Development | React Native & Firebase",
    category: "Software Engineering",
    status: "Completed",
    image: "/petsitting.jpg",
    description:
      "Mobile application connecting pet owners with trusted pet sitters to discover sitters, send personalized booking requests, communicate via in-app messaging, and receive daily pet care diary updates.",
    highlights: {
      title: "Key Features",
      items: [
        {
          label: "Dual User Registration & Profiles",
          text: "Allows users to register as either pet owners or pet sitters and maintain their respective profiles.",
        },
        {
          label: "Pet Sitter Discovery & Booking Requests",
          text: "Enables pet owners to find pet sitters based on their preferences and requirements and send personalized sitting requests.",
        },
        {
          label: "In-App Messaging",
          text: "Provides a messaging facility for pet owners and pet sitters to communicate, discuss requirements, and coordinate pet-sitting arrangements.",
        },
        {
          label: "Daily Pet Care Diary",
          text: "Allows pet sitters to document daily pet-sitting activities by uploading images, keeping pet owners updated about their pets' routines and experiences.",
        },
        {
          label: "Activity & Image Updates",
          text: "Supports visual updates of pets' daily activities, helping owners stay connected and informed while their pets are under someone else's care.",
        },
        {
          label: "Badge-Based Rating & Review System",
          text: "Enables pet owners to award badges to pet sitters based on their service and performance, providing a way to recognize reliable and quality pet care.",
        },
        {
          label: "Trust & Transparency",
          text: "Combines sitter profiles, communication, daily activity reports, and owner-awarded badges to encourage confidence between pet owners and sitters.",
        },
      ],
    },
    techGroups: [
      {
        group: "Mobile Application",
        items: ["React Native"],
      },
      {
        group: "Backend & Data Management",
        items: ["Firebase", "Cloud Firestore / Firebase Database"],
      },
      {
        group: "Authentication & Storage",
        items: ["Firebase Authentication", "Firebase Storage"],
      },
    ],
    tags: ["React Native", "Firebase", "Firebase Auth", "Cloud Firestore", "Firebase Storage"],
    github: "https://github.com/Chathu-P/Pet-Sitting-App-Test",
    live: null,
    featured: false,
    color: "slate",
  },
];

const statusMap: Record<string, { pill: string; dot: string }> = {
  Completed: {
    pill: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
    dot: "bg-emerald-400",
  },
  "In Progress": {
    pill: "bg-amber-500/10 text-amber-300 border-amber-500/25",
    dot: "bg-amber-400 animate-pulse",
  },
  Published: {
    pill: "bg-indigo-500/10 text-indigo-300 border-indigo-500/25",
    dot: "bg-indigo-400",
  },
};

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [hoveredImage, setHoveredImage] = useState(false);
  const [pinnedImage, setPinnedImage] = useState(false);
  const pushedModalHistoryRef = useRef(false);
  const pinnedImageRef = useRef(false);

  const setImagePinned = useCallback((pinned: boolean) => {
    pinnedImageRef.current = pinned;
    setPinnedImage(pinned);
  }, []);

  const openModal = useCallback((project: (typeof projects)[number]) => {
    setHoveredImage(false);
    setImagePinned(false);
    setSelectedProject(project);
    if (typeof window !== "undefined" && !pushedModalHistoryRef.current) {
      window.history.pushState({ ...window.history.state, projectModal: true }, "");
      pushedModalHistoryRef.current = true;
    }
  }, [setImagePinned]);

  const closeModal = useCallback(() => {
    setHoveredImage(false);
    setImagePinned(false);
    setSelectedProject(null);
    if (typeof window !== "undefined" && pushedModalHistoryRef.current) {
      pushedModalHistoryRef.current = false;
      window.history.back();
    }
  }, [setImagePinned]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (pinnedImageRef.current) {
        setImagePinned(false);
        setHoveredImage(false);
        return;
      }
      closeModal();
    };
    const onPopState = () => {
      pushedModalHistoryRef.current = false;
      setHoveredImage(false);
      setImagePinned(false);
      setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, [closeModal, setImagePinned]);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 4);
  const colorMap: Record<string, { border: string; glow: string; tag: string; badge: string }> = {
    blue: {
      border: "hover:border-indigo-500/40",
      glow: "hover:shadow-accent-blue",
      tag: "text-indigo-300 bg-indigo-500/10",
      badge: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    },
    violet: {
      border: "hover:border-violet-500/40",
      glow: "hover:shadow-accent-violet",
      tag: "text-violet-300 bg-violet-500/10",
      badge: "text-violet-400 bg-violet-500/10 border-violet-500/20",
    },
    slate: {
      border: "hover:border-slate-500/40",
      glow: "",
      tag: "text-slate-300 bg-slate-500/10",
      badge: "text-slate-400 bg-slate-500/10 border-slate-500/20",
    },
  };

  return (
    <section id="projects" className="relative py-16 overflow-hidden">
      <div className="orb w-80 h-80 bg-violet-500/10 top-0 right-0" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-lg sm:text-2xl tracking-widest text-indigo-400 uppercase">
            03. Projects
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black">
            Things I&apos;ve <span className="gradient-text">Built</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            A selection of projects that showcase my skills and passion for building
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setShowAll(false);
              }}
              className={`px-4 py-2 rounded-full font-mono text-xs transition-all ${activeCategory === cat
                ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white"
                : "glass text-gray-400 hover:text-white border border-white/10"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid (2 cards per row) */}
        <div className="grid md:grid-cols-2 gap-7">
          {visibleProjects.map((project) => {
            const c = colorMap[project.color];
            const statusStyle = statusMap[project.status] ?? statusMap.Published;
            return (
              <div
                key={project.title}
                onClick={() => openModal(project)}
                className="relative min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-white/10 hover:border-white/25 transition-all duration-300 hover:-translate-y-1.5 group flex flex-col justify-between bg-[#080c17] cursor-pointer"
              >
                {/* Full-card background image / fallback */}
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/70 via-[#0b0f19] to-violet-950/60 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.22),transparent_55%)]" />
                )}

                {/* Gradient overlay for bottom-left text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/85 to-[#060913]/20 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#060913]/80 via-[#060913]/30 to-transparent pointer-events-none" />

                {/* Top bar: Status on left, Featured & Links on right */}
                <div className="relative z-10 p-5 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono border backdrop-blur-md bg-black/55 ${statusStyle.pill}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                    {project.status}
                  </span>

                  <div className="flex items-center gap-2">
                    {project.featured && (
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono border backdrop-blur-md bg-black/55 ${c.badge}`}
                      >
                        <Star size={10} /> featured
                      </span>
                    )}
                    {(project.github || project.githubLinks) && (
                      <a
                        href={project.github ?? project.githubLinks![0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded-lg backdrop-blur-md bg-black/50 border border-white/15 text-gray-300 hover:text-white hover:border-white/40 transition-colors"
                        aria-label="GitHub"
                      >
                        <Github size={15} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg backdrop-blur-md bg-indigo-500/25 border border-indigo-400/40 text-indigo-200 hover:bg-indigo-500/40 hover:text-white font-mono text-xs transition-colors"
                        aria-label="Live"
                      >
                        Live <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Bottom-left text content over gradient */}
                <div className="relative z-10 p-6 pt-16 text-left">
                  <span className="inline-block font-mono text-[11px] text-indigo-300 uppercase tracking-wider mb-1.5">
                    {project.category}
                  </span>

                  <h3 className="font-bold text-xl text-white mb-2 group-hover:text-indigo-300 transition-colors leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-gray-300/90 text-sm leading-relaxed mb-4 max-w-lg line-clamp-3 text-justify">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-1 rounded-md font-mono text-xs backdrop-blur-sm border border-white/10 ${c.tag}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProjects.length > 4 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 glass border border-indigo-500/30 hover:border-indigo-400/60 text-indigo-300 hover:text-white px-6 py-3 rounded-xl font-mono text-sm transition-all hover:scale-105 cursor-pointer"
            >
              {showAll ? "Show Less" : "See More"}
            </button>
          </div>
        )}

        <div className="text-center mt-10">
          <a
            href="https://github.com/Chathu-P"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 glass border border-white/10 hover:border-indigo-400/30 text-gray-300 hover:text-indigo-400 px-6 py-3 rounded-xl font-mono text-sm transition-all hover:scale-105"
          >
            <Github size={16} />
            See more on GitHub
          </a>
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-5xl rounded-t-2xl sm:rounded-2xl overflow-hidden bg-[#0b0f19] border border-white/15 shadow-2xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-gray-300 hover:text-white hover:bg-black/80 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            {/* Modal body */}
            <div className="p-5 sm:p-6 md:p-8">
              <div
                className={`mb-6 ${selectedProject.image
                  ? "grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
                  : ""
                  }`}
              >
                {/* Left: Title, metadata & overview text */}
                <div className={selectedProject.image ? "md:col-span-7" : ""}>
                  <div className="flex flex-wrap items-center gap-2 mb-3 pr-10 md:pr-0">
                    <span className="font-mono text-xs text-indigo-400 uppercase tracking-wider">
                      {selectedProject.category}
                    </span>
                    <span className="text-gray-600">•</span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono border ${(statusMap[selectedProject.status] ?? statusMap.Published).pill
                        }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${(statusMap[selectedProject.status] ?? statusMap.Published).dot
                          }`}
                      />
                      {selectedProject.status}
                    </span>
                    {selectedProject.featured && (
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono border ${colorMap[selectedProject.color].badge
                          }`}
                      >
                        <Star size={10} /> featured
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5 leading-snug pr-10 md:pr-0">
                    {selectedProject.fullTitle ?? selectedProject.title}
                  </h3>

                  {selectedProject.subtitle && (
                    <p className="font-mono text-xs text-indigo-300/90 mb-4">
                      {selectedProject.subtitle}
                    </p>
                  )}

                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed mt-3 text-justify">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Right: Project image (hover or click to pop out) */}
                {selectedProject.image && (
                  <div className="md:col-span-5 md:pt-8">
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredImage(true)}
                      onMouseLeave={() => setHoveredImage(false)}
                      onClick={() => setImagePinned(true)}
                      aria-label={`Preview ${selectedProject.title} image`}
                      className="group/img relative w-full rounded-xl overflow-hidden bg-[#060913] border border-white/15 hover:border-indigo-400/50 transition-all cursor-zoom-in block text-left"
                    >
                      <Image
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        width={1600}
                        height={1000}
                        className="w-full h-auto max-h-64 sm:max-h-72 object-contain transition-transform duration-300 group-hover/img:scale-[1.03]"
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/15 text-[11px] font-mono text-gray-200">
                        <ZoomIn size={12} className="text-indigo-400" />
                        <span>Hover / Click</span>
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {selectedProject.highlights && (
                <div className="mb-6">
                  <h4 className="font-mono text-xs text-indigo-400 uppercase tracking-wider mb-3">
                    {selectedProject.highlights.title}
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.items.map((item) => (
                      <li
                        key={item.label}
                        className="rounded-xl bg-white/[0.03] border border-white/5 p-3.5 text-sm leading-relaxed text-gray-300 text-justify"
                      >
                        <span className="font-semibold text-white">
                          {item.label}:{" "}
                        </span>
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.practices && (
                <div className="mb-6">
                  <h4 className="font-mono text-xs text-indigo-400 uppercase tracking-wider mb-3">
                    {selectedProject.practices.title}
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.practices.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl bg-white/[0.03] border border-white/5 px-3.5 py-2.5 text-sm leading-relaxed text-gray-300 flex items-start gap-2.5 text-justify"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.takeaway && (
                <div className="mb-6 rounded-xl bg-white/[0.03] border border-white/10 p-4">
                  <h4 className="font-mono text-xs text-indigo-400 uppercase tracking-wider mb-2.5">
                    {selectedProject.takeaway.title}
                  </h4>
                  <div className="space-y-2 text-sm leading-relaxed text-gray-300 text-justify">
                    {selectedProject.takeaway.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>
              )}

              {selectedProject.techGroups ? (
                <div className="mb-6 space-y-4">
                  {selectedProject.techGroups.map((tg) => (
                    <div key={tg.group}>
                      <h4 className="font-mono text-xs text-gray-400 uppercase tracking-wider mb-2">
                        {tg.group}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {tg.items.map((item) => (
                          <span
                            key={item}
                            className={`px-3 py-1 rounded-md font-mono text-xs border border-white/10 ${colorMap[selectedProject.color].tag
                              }`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mb-6">
                  <h4 className="font-mono text-xs text-gray-400 uppercase tracking-wider mb-2.5">
                    Technologies &amp; Topics
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 rounded-md font-mono text-xs border border-white/10 ${colorMap[selectedProject.color].tag
                          }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {(selectedProject.github || selectedProject.githubLinks || selectedProject.live) && (
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                  {/* Single GitHub link */}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono text-xs transition-colors"
                    >
                      <Github size={15} />
                      View on GitHub
                    </a>
                  )}
                  {/* Multiple GitHub links (e.g. DriveLux) */}
                  {selectedProject.githubLinks?.map(({ label, url }) => (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono text-xs transition-colors"
                    >
                      <Github size={15} />
                      {label}
                    </a>
                  ))}
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/35 border border-indigo-400/40 text-indigo-200 hover:text-white font-mono text-xs transition-colors"
                    >
                      Live Preview <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              )}

              {/* Sticky bottom bar — always reachable without scrolling up */}
              <div className="sticky bottom-0 left-0 right-0 mt-6 pt-4 pb-2 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/95 to-transparent flex justify-start">
                <button
                  type="button"
                  onClick={closeModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass border border-white/15 text-gray-300 hover:text-white hover:border-indigo-400/40 font-mono text-xs transition-all hover:scale-105 cursor-pointer"
                >
                  <ChevronLeft size={15} />
                  Back
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Enlarged Image Popup (triggered on hover or click) */}
      {selectedProject?.image && (hoveredImage || pinnedImage) && (
        <div
          className={`fixed inset-0 z-[60] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 ${pinnedImage ? "pointer-events-auto" : "pointer-events-none"
            }`}
          onClick={() => {
            setImagePinned(false);
            setHoveredImage(false);
          }}
        >
          <div
            className="relative max-w-5xl w-full max-h-[88vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {pinnedImage && (
              <button
                type="button"
                onClick={() => {
                  setImagePinned(false);
                  setHoveredImage(false);
                }}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/75 border border-white/20 text-gray-200 hover:text-white hover:bg-black transition-colors cursor-pointer"
                aria-label="Close image preview"
              >
                <X size={18} />
              </button>
            )}
            <Image
              src={selectedProject.image}
              alt={selectedProject.title}
              width={1600}
              height={1000}
              className="w-auto max-w-full max-h-[85vh] object-contain rounded-xl border border-white/15 bg-[#060913] shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
