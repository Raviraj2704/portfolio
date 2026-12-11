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
      id: "event-ai",
      title: "Event AI — Full-Stack Event Management Platform",
      pitch:
        "End-to-end conference & event platform with AI scheduling and attendee networking.",
      initiative:
        "Inspired by real-world annual conference apps like SHRM, I architected and built this full-stack event platform independently from scratch to handle end-to-end attendee and admin workflows.",
      whatItDoes:
        "Provides role-based access control (RBAC) for admins and attendees, automated clash-free AI schedule generation based on user interests, session summaries, and smart attendee networking.",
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
      id: "rag-document-agent",
      title: "RAG Document Agent — Multi-Format Enterprise Q&A System",
      pitch:
        "Private multi-document Q&A assistant returning grounded answers with exact citations.",
      initiative:
        "Built to solve the challenge of querying private company documents accurately without exposing raw files to generic public chatbots.",
      whatItDoes:
        "Lets users upload PDF, DOCX, TXT, XLSX, and CSV files and ask natural-language questions, returning grounded answers with exact source citations.",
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
      id: "invoice-agent",
      title: "Invoice Reconciliation Agent — 3-Way Matching & HITL System",
      pitch:
        "AI agent that verifies supplier invoices against POs and delivery receipts with deterministic Python rules and a human review queue.",
      initiative:
        "Built to automate repetitive finance operations safely—the LLM only extracts PDF text into Pydantic-validated JSON, while deterministic Python rules handle all math and approval decisions to block hallucinations and prompt injection.",
      whatItDoes:
        "Extracts invoice PDFs, checks for duplicates, missing POs, price variances, over-billing, and high-value thresholds, then auto-approves, auto-rejects, or routes exceptions to a FastAPI review queue with drafted vendor emails. Scored 30/30 on normal invoices and 6/6 against prompt-injection attacks.",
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