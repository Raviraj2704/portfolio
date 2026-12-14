export interface Project {
  id: string;
  title: string;
  pitch: string;
  initiative: string;
  whatItDoes: string;
  howItsBuilt: string;
  techStack: string[];
  image: string;
  gallery?: string[];
  liveUrl?: string;
  videoUrl?: string;
  githubUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const portfolio = {
  name: "Ravi Raja Panthulu",
  role: "Agentic AI & Python Developer",
  hook: "Building autonomous AI agents and production-ready web apps with Python, FastAPI, LangChain, and React.",
  location: "Hyderabad, India",
  email: "ravirajapanthulu@gmail.com",
  phone: "+91 6302345420",
  github: "https://github.com/Raviraj2704",
  linkedin: "https://www.linkedin.com/in/raviraja-panthulu-62387a350/",
  resumeUrl: "/resume.pdf",

  projects: [
    {
      title: "AI Conference & Networking Platform",
      pitch:
        "AI-powered conference platform that eliminates session clashes and simplifies attendee networking.",
      initiative:
        "At large multi-track conferences and tech summits, attendees struggle with overlapping schedules and finding relevant talks or peers. I built this platform from scratch to resolve schedule conflicts automatically and give organizers a single hub for agendas, speakers, and attendee discovery.",
      whatItDoes:
        "Generates personalized clash-free schedules based on attendee interests, delivers AI session summaries, enables targeted peer networking, and provides secure role-based access control (RBAC) for organizers.",
      howItsBuilt:
        "FastAPI + SQLAlchemy + PostgreSQL backend deployed on Render (Singapore region, cutting query latency from 0.6s to 0.3s) paired with a React + Vite frontend on Vercel, complete with email verification, rate limiting, and error tracking.",
      techStack: [  
        "FastAPI",
        "SQLAlchemy",
        "PostgreSQL",
        "React",
        "Vite",
        "Render / Vercel",
      ],
      image: "/images/event-ai-1.jpg",
      gallery: [
        "/images/event-ai-1.jpg",
        "/images/event-ai-2.jpg",
        "/images/event-ai-3.jpg",
        "/images/event-ai-4.jpg",
        "/images/event-ai-5.jpg",
      ],
      liveUrl: "https://frontend-livid-two-96gqet7oy4.vercel.app/",
      videoUrl:
        "https://res.cloudinary.com/aggnoisu/video/upload/v1796913088/Video_Project_3_1.mp4", // <-- paste your Cloudinary Event AI video URL here
      githubUrl: "https://github.com/Raviraj2704/event-ai",
    },
    {
      title: "RAG Document Agent — Multi-Format Q&A Assistant",
      pitch:
        "Verified document research assistant that eliminates manual searching and AI hallucinations.",
      initiative:
        "Teams waste hours digging through long PDFs, reports, and spreadsheets, while standard AI chatbots often hallucinate answers without proof. I built this agent so users can query multi-format documents and verify every answer with exact source citations.",
      whatItDoes:
        "Ingests PDF, DOCX, TXT, XLSX, and CSV files into a searchable workspace, retrieves only grounded passages using semantic vector search, and returns cited answers users can audit in one click.",
      howItsBuilt:
        "Python and Streamlit app powered by LangChain text splitters, HuggingFace all-MiniLM-L6-v2 embeddings, FAISS vector indexing, and Groq API for fast inference.",
      techStack: [
        "Python",
        "Streamlit",
        "LangChain",
        "FAISS",
        "HuggingFace",
        "Groq API",
      ],
      image: "/images/rag-agent.png",
      gallery: [
        "/images/rag-agent-1.png",
        "/images/rag-agent-2.png",
        "/images/rag-agent-3.png",
        "/images/rag-agent-4.png",  
      ],
      liveUrl: "https://frontend-psi-navy-67.vercel.app/",   // <-- paste live URL or set to "" if local
      videoUrl: "https://res.cloudinary.com/aggnoisu/video/upload/v1796970133/Video_Project_4.mp4", // <-- optional Cloudinary video URL
      githubUrl: "https://github.com/Raviraj2704/rag-document-agent",
    },
    {
      title: "Invoice Reconciliation Agent — 3-Way Matching & HITL System",
      pitch:
        "Automated 3-way invoice verification agent that catches over-billing and blocks AI fraud.",
      initiative:
        "Finance teams lose hours manually matching supplier invoices against purchase orders and delivery receipts—leading to missed duplicates and overcharges, while pure-LLM tools risk math hallucinations and prompt-injection attacks. I built this agent to automate invoice auditing safely so humans only review genuinely flagged exceptions.",
      whatItDoes:
        "Extracts invoice PDFs into Pydantic-validated JSON (3x retries), runs deterministic Python rules to flag duplicates, missing POs, price variances, over-billing, and high-value bills, and routes exceptions to a FastAPI review queue with drafted vendor emails (30/30 normal accuracy, 6/6 prompt-injection defense, 41 pytest tests).",
      howItsBuilt:
        "Python, LangGraph, Groq (gpt-oss-20b/120b), Pydantic (with 3x extraction retries), SQLite audit logs, FastAPI review UI, Docker, and 41 automated pytest tests in GitHub Actions CI.",
      techStack: [
        "LangGraph",
        "FastAPI",
        "Groq API",
        "Pydantic",
        "SQLite",
        "Docker / pytest",
      ],
      image: "/images/invoice-agent.png",
      gallery: [
        "/images/invoice-agent-1.png",
        "/images/invoice-agent-2.png",
        "/images/invoice-agent-3.png",
        "/images/invoice-agent-4.png",
        "/images/invoice-agent-5.png",   
        "/images/invoice-agent-6.png",
      ],
      liveUrl: "https://invoice-reconciliation-agent-m2lt.onrender.com", // leave "" if local-only
      videoUrl: "", // <-- optional Cloudinary .mp4 URL
      githubUrl: "https://github.com/Raviraj2704/invoice-reconciliation-agent",
    },
    {
      id: "vaibhav-crosspost-agent",
      title: "Vaibhav Crosspost Agent — 24/7 Human-in-the-Loop Automation",
      pitch:
        "Autonomous YouTube-to-Facebook syndication pipeline with WhatsApp approval gate.",
      initiative:
        "Designed an autonomous content syndication pipeline with a manual WhatsApp approval gate so nothing publishes without creator sign-off.",
      whatItDoes:
        "Continuously monitors a YouTube RSS feed for new uploads, pings the creator on WhatsApp for one-tap approval, and automatically crossposts approved videos to Facebook.",
      howItsBuilt:
        "24/7 Python Flask webhook service hosted on Render/Railway, integrating Twilio WhatsApp API and the Facebook Graph API.",
      techStack: [
        "Python",
        "Flask",
        "Twilio WhatsApp API",
        "Facebook Graph API",
        "Render / Railway",
      ], 
      image: "/images/youtube-agent.png",
      videoUrl: "", // <-- paste your Cloudinary Vaibhav Agent video URL here
      githubUrl: "https://github.com/Raviraj2704/vaibhav_sisinty",
    },
  ] as Project[],

  skills: [
    {
      category: "AI & Agentic Frameworks",   
      items: [
        "LangChain",
        "LangGraph",
        "RAG Pipelines",
        "FAISS",
        "Groq API",
        "Gemini API",
        "HuggingFace Embeddings",
      ],
    },
    {
      category: "Backend & Databases",
      items: [
        "Python",
        "FastAPI",
        "Flask",
        "SQLAlchemy",
        "PostgreSQL",
        "SQLite",
        "REST APIs",
      ],
    },
    {
      category: "Frontend & Deployment",
      items: [
        "React",
        "TypeScript",
        "Vite",
        "Streamlit",
        "Render",
        "Vercel",
        "Railway",
      ],
    },
    {
      category: "Training & Workshops",
      items: [
        "Generative AI Mastermind (Outskill)",
        "Claude AI Mastermind (Outskill)",
        "Vibe Coding (Kaggle)",
      ],
    },
  ] as SkillGroup[],
};