export const portfolioData = {
  personal: {
    name: "Akanksha Musande",
    title: "AI/ML Engineer | Data Scientist | Python Developer",
    subtitle: "Full Stack AI/ML Engineer with 3+ Years Experience",
    email: "akankshamusande00@gmail.com",
    phone: "+91 7058149814",
    location: "Pune, India",
    linkedin: "https://linkedin.com/in/akanksha-musande-2702811b6",
    bio: "Accomplished Full Stack AI/ML Engineer with 3+ years of hands-on experience designing, developing, and deploying enterprise-scale AI agentic platforms and data-driven solutions. Expert in Python, FastAPI, React, machine learning, and cloud technologies.",
  },

  skills: {
    "Programming Languages": ["Python", "R", "JavaScript", "TypeScript"],
    "AI/ML Technologies": ["LLMs (Gemini, ChatGPT, Claude)", "LangChain", "LiteLLM", "Vertex AI", "Neural Networks", "RAG"],
    "Backend Technologies": ["FastAPI", "Django", "Celery", "Flask", "REST APIs", "Microservices"],
    "Frontend Technologies": ["React", "TypeScript", "Tailwind CSS", "JavaScript ES6+"],
    "Databases & Data": ["PostgreSQL", "MySQL", "BigQuery", "SQLAlchemy ORM"],
    "Cloud & DevOps": ["Google Cloud Platform", "Cloud Run", "Cloud SQL", "Docker", "Cloud Build"],
    "AI/ML Tools": ["Google ADK", "Model Context Protocol", "LangChain", "PyPDF2", "Tesseract OCR"],
    "Development Tools": ["VS Code", "Git", "Jupyter Notebook", "Postman", "pytest"],
  },

  experience: [
    {
      id: 1,
      company: "SATUNIQ",
      position: "Full Stack AI/ML Engineer",
      duration: "April 2024 - Present",
      location: "Pune, India",
      current: true,
      projects: [
        {
          name: "EngazeIQ - Enterprise AI Agentic Platform",
          duration: "April 2025 - Present",
          description: "Led end-to-end development of EngazeIQ, an enterprise-scale AI agentic platform deployed on Google Cloud Run with 20+ pre-built agents. The platform enables dynamic agent creation, real-time evaluation using LLM-as-Judge, comprehensive monitoring with metrics dashboards, and multi-tenant workspace management.",
          achievements: [
            "Built FastAPI microservices for agent orchestration with Server-Sent Events (SSE) streaming",
            "Architected React 19 + TypeScript frontend with ADK Agent Builder UI for visual agent creation",
            "Integrated Google ADK v1.18 with Gemini 2.0 Flash, OpenAI GPT-4, Claude via LiteLLM",
            "Developed Model Context Protocol (MCP) server for tool/function integration",
            "Engineered RAG system: Pinecone vector DB, document processing, semantic search",
            "Implemented persistent conversation memory using Vertex AI Sessions",
            "Built real-time evaluation framework using LLM-as-Judge for quality scoring",
            "Set up BigQuery analytics pipeline for agent performance metrics",
            "Configured multi-tenant RBAC with Organization, Workspace, User isolation",
            "Automated CI/CD deployment pipelines using Google Cloud Build",
          ],
          tech: ["FastAPI", "React 19", "TypeScript", "Google Cloud", "Gemini AI", "LangChain", "PostgreSQL", "Docker"],
        },
      ],
    },
    {
      id: 2,
      company: "SPRINGUPLABS",
      position: "Junior Software Developer / Data Scientist",
      duration: "December 2022 - March 2024",
      location: "Pune, India",
      current: false,
      projects: [
        {
          name: "Speed Dating App",
          duration: "Oct 2023 - March 2024",
          description: "Developed and debugged dynamic dating application with optimized performance and enhanced user experience.",
          achievements: [
            "Optimized database queries for performance",
            "Enhanced user experience and interface",
            "Implemented dynamic matching algorithms",
          ],
          tech: ["Django", "Python", "Celery", "Jinja2", "JavaScript"],
        },
        {
          name: "AI-Powered Meeting Scheduler",
          duration: "Dec 2022 - Mar 2023",
          description: "Built AI-powered virtual assistant using advanced NLP for intelligent meeting scheduling with preference understanding and smart recommendations.",
          achievements: [
            "Implemented advanced NLP algorithms",
            "Created preference understanding engine",
            "Built smart time recommendation system",
          ],
          tech: ["Python", "NLP", "Machine Learning", "Pandas"],
        },
        {
          name: "Smart Parley - Frontend UI",
          duration: "5 Months, 2023",
          description: "Designed modular React-based UI components with responsive design and seamless navigation.",
          achievements: [
            "Created modular, reusable components",
            "Implemented responsive design patterns",
            "Collaborated with design teams for UI/UX",
          ],
          tech: ["React", "HTML/CSS", "JavaScript"],
        },
      ],
    },
  ],

  education: [
    {
      degree: "M.Sc. in Statistics",
      institution: "Tuljaram Chaturchand College, Baramati",
      year: "2022",
      cgpa: "8.12",
    },
    {
      degree: "B.Sc. in Statistics",
      institution: "Pratibha College of Commerce & Computer Studies, Chinchwad",
      year: "2020",
      cgpa: "7.12",
    },
    {
      degree: "H.S.C.",
      institution: "Azeem Jr. College, Ausa",
      year: "2017",
      cgpa: "First Division",
    },
  ],

  certifications: [
    "Certificate Course in Python Programming",
    "Data Associate Professional Development - Symbiosis Skill & Professional University",
    "Basic SPSS (Statistical Package for Social Sciences) - M.Sc. coursework",
    "Cytel Pvt. Ltd. Fly High Scholarship Award during M.Sc.",
  ],

  achievements: [
    "First Place Winner - Cricket CM CHASHAK Competition",
    "Cytel Pvt. Ltd. Fly High Scholarship Award",
    "Developed enterprise-scale AI platform serving 4 independent microservices",
    "Successfully integrated 20+ pre-built agents in production environment",
  ],

  softSkills: [
    "Problem-solving",
    "System Design",
    "Code Review",
    "Technical Documentation",
    "Agile Development",
    "Debugging & Diagnostics",
    "Team Collaboration",
    "Leadership",
  ],

  languages: ["English (Fluent)", "Hindi (Fluent)", "Marathi (Fluent)"],

  hobbies: ["Reading", "Trekking", "Cricket", "Volleyball"],
};
