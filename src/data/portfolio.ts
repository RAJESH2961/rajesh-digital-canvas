// Single source of truth for all verified portfolio content.

export const site = {
  url: "https://rajesh2906.netlify.app",
  name: "Rajesh Gangadharam",
  shortName: "Rajesh",
  initials: "RG",
  role: "AI Engineer & Full Stack Developer",
  headline: "I build intelligent software for the real world.",
  heroDescription:
    "AI Engineer & Full Stack Developer building intelligent applications, scalable backend systems and production-ready SaaS experiences.",
  location: "Tirupati, Andhra Pradesh, India",
  availability: "Open to full-time & freelance roles",
  resumeUrl: "/Rajesh_G_FullStack_AI_Engineer.pdf",
  resumeFileName: "Rajesh_G_FullStack_AI_Engineer.pdf",
  portraitImage: "/rajesh-portrait.jpg",
  workspaceImage: "/profile.jpg",
};

export const socials = {
  email: "grajesh2906@gmail.com",
  phone: "+91 7993763103",
  whatsapp: "https://wa.me/917993763103",
  github: "https://github.com/Rajesh2961",
  linkedin: "https://www.linkedin.com/in/Rajesh2906/",
  leetcode: "https://leetcode.com/u/raj_sh",
};

export const getGmailComposeUrl = (subject = "Portfolio Inquiry", body = "") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(socials.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const aboutContent = {
  eyebrow: "About Me",
  title: "Engineering software where AI intelligence meets resilient backend architecture.",
  paragraphs: [
    "I am an AI Engineer, Full Stack Developer, and Computer Science undergraduate (9.2 CGPA through 7th semester at The Apollo University, following a 90% Diploma in CSE) focused on shipping production-grade SaaS platforms and Generative AI workflows.",
    "Across production work at Webvoid Technologies and backend engineering at Digital Hercules Innovations, I have built end-to-end systems used by real learners and teams—from multi-tenant RAG chatbots on Weaviate and AI-powered interview engines to AI-assisted online compilers, strict RBAC/ABAC authorization, and high-throughput SQL pipelines.",
    "My engineering approach starts with the business problem and system constraints: designing clean database schemas, resilient API contracts, predictable LLM orchestration with streaming UX, and maintainable React/TypeScript interfaces that feel effortless to use.",
  ],
  highlights: [
    { label: "Production Focus", value: "SaaS, Multi-Tenant RAG & LLM Workflows" },
    { label: "Core Stack", value: "Python, FastAPI, Django, React, TypeScript, PostgreSQL" },
    { label: "Problem Solving", value: "250+ LeetCode Problems Solved" },
    { label: "Education", value: "B.Tech CSE (9.2 CGPA) · Diploma CSE (90%)" },
  ],
};

export const education = [
  {
    degree: "B.Tech, Computer Science and Engineering",
    institution: "The Apollo University, Chittoor",
    score: "CGPA 9.2 / 10 (7th sem)",
    period: "2024 — Apr 2027 (exp)",
  },
  {
    degree: "Diploma, Computer Science and Engineering",
    institution: "Sri Venkateswara College of Engineering & Technology, Chittoor",
    score: "90%",
    period: "2021 — 2024",
  },
];

export type ExperienceItem = {
  id: string;
  role: string;
  roleType: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  productContext: string;
  summary: string;
  individualContributions: string[];
  teamAndPlatformOutcomes: string[];
  challenges: string;
  tech: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "webvoid",
    role: "Full Stack AI Engineer (Intern)",
    roleType: "Internship · Production SaaS",
    company: "Webvoid Technologies Pvt. Ltd.",
    companyUrl: "https://webvoidtechnologies.com",
    period: "Nov 2025 — Oct 2026",
    location: "Chittoor, Andhra Pradesh",
    productContext: "WebHise Career SaaS, AI Interview Bot & Multi-Tenant Academic RAG",
    summary:
      "Shipped production Generative AI applications and full-stack SaaS modules across WebHise and Webvoid's learning ecosystem.",
    individualContributions: [
      "Built an AI-powered interview bot that parses uploaded resumes, generates personalized questions, conducts interactive interviews, and evaluates responses with LLMs.",
      "Implemented a multi-tenant RAG chatbot across PDF, TXT, images, and documents using Weaviate semantic search with OpenAI, Gemini, and DeepSeek routing.",
      "Built an AI-assisted online compiler and test-case evaluation workflows in WebHise, alongside an LLM utility converting PostgreSQL test fixtures across programming languages (80% less manual effort).",
      "Implemented JWT auth, hybrid RBAC/ABAC, college-level multi-tenancy, API rate limiting, and React SSE streaming interfaces.",
    ],
    teamAndPlatformOutcomes: [
      "Contributed end-to-end modules for WebHise (online compiler, coding challenges, job portal, job tracker, resume builder, ATS checker).",
      "Connected 40+ hours of video learning and 5,400+ interview questions for Webvoid Academy via third-party LMS APIs, deployed on Docker & AWS.",
    ],
    challenges:
      "Enforcing strict college-level multi-tenant isolation across vector embeddings while streaming multi-LLM responses smoothly under rate limits.",
    tech: [
      "React.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Weaviate",
      "OpenAI / Gemini / DeepSeek",
      "RBAC / ABAC",
      "Docker",
      "AWS",
    ],
  },
  {
    id: "digital-hercules",
    role: "Backend Developer Intern",
    roleType: "Internship · Remote",
    company: "Digital Hercules Innovations",
    period: "Mar 2025 — Jul 2025",
    location: "Remote",
    productContext: "CreateAiGenie Advertising & ML Analytics Platform",
    summary:
      "Engineered automated data ingestion pipelines, database query optimizations, and async ML APIs for CreateAiGenie.",
    individualContributions: [
      "Developed Django REST APIs and scheduled Cron pipelines ingesting Amazon Ads data daily, reducing manual operational effort by 70%.",
      "Optimized MySQL schemas with compound indexing and N+1 query elimination, improving query execution speed by 40%.",
      "Designed asynchronous API workflows for ML prediction models and cleaner frontend response contracts, cutting average page-load time by 25%.",
    ],
    teamAndPlatformOutcomes: [
      "Delivered reliable daily advertising metrics ingestion and faster analytics endpoints for product dashboards.",
    ],
    challenges:
      "Eliminating slow relational joins and N+1 bottlenecks on growing Amazon Ads datasets while keeping prediction endpoints non-blocking.",
    tech: ["Python", "Django REST Framework", "MySQL", "Cron Jobs", "Async APIs", "Indexing"],
  },
  {
    id: "trigen-tech",
    role: "Web Development Intern",
    roleType: "Internship · On-site",
    company: "Tri-Gen Tech IT Solutions",
    period: "Dec 2023 — May 2024",
    location: "Tirupati, Andhra Pradesh",
    productContext: "Client Web Applications & Frontend Performance",
    summary:
      "Built responsive client websites and improved frontend performance and third-party API integrations.",
    individualContributions: [
      "Built and maintained five responsive client websites using HTML5, CSS3, JavaScript (ES6+), and third-party REST API integrations.",
      "Improved load speed by 30% through asset compression, code splitting, lazy loading, and mobile-first UI engineering.",
    ],
    teamAndPlatformOutcomes: [
      "Delivered five production client websites with improved mobile responsiveness and faster load times.",
    ],
    challenges:
      "Balancing responsive visual layouts with lean asset payloads on mobile connections.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "REST APIs", "Lazy Loading", "Code Splitting"],
  },
];

export type SkillCategoryId = "ai" | "frontend" | "backend" | "infra";

export type SkillItem = {
  name: string;
  context: string;
};

export type SkillCategory = {
  id: SkillCategoryId;
  title: string;
  shortTitle: string;
  tagline: string;
  skills: SkillItem[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    shortTitle: "AI & LLMs",
    tagline: "Production RAG architectures, multi-LLM orchestration, and real-time streaming inference.",
    skills: [
      { name: "LLM Integration", context: "Multi-provider orchestration across OpenAI, Claude, Gemini, DeepSeek, and Groq APIs with retry & fallback handling." },
      { name: "Retrieval-Augmented Generation", context: "End-to-end ingestion, chunking, embedding, and grounded generation pipelines for multi-tenant knowledge bases." },
      { name: "Prompt Engineering", context: "Structured evaluation rubrics, SQL validation prompts, and multi-artifact architecture generation." },
      { name: "Vector Databases", context: "Semantic indexing and tenant-scoped vector retrieval using Weaviate and ChromaDB." },
      { name: "Semantic Search", context: "Hybrid metadata + dense vector retrieval across PDFs, TXT, Office docs, and OCR-extracted images." },
      { name: "AI Application Development", context: "Resume-aware interview bots, NL-to-SQL engines, multimodal screenshot-to-HTML, and study assistants." },
      { name: "Streaming AI Responses", context: "Incremental token rendering in React via FastAPI Server-Sent Events (SSE)." },
      { name: "LangChain", context: "Conversational memory, retrieval chains, and structured LLM workflow composition." },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    shortTitle: "Frontend",
    tagline: "Type-safe, responsive interfaces with fluid state management and real-time AI UX.",
    skills: [
      { name: "React", context: "Reusable component architectures, streaming chat interfaces, and SaaS dashboards." },
      { name: "Next.js", context: "Modern React application patterns, routing, and SEO-ready web experiences." },
      { name: "TypeScript", context: "Strict API contracts, strongly typed state, and scalable frontend codebases." },
      { name: "JavaScript", context: "ES6+ asynchronous programming, DOM optimization, and interactive browser rendering." },
      { name: "Tailwind CSS", context: "Custom design systems, responsive grids, dark/light theming, and utility-first UI polish." },
      { name: "Responsive UI Development", context: "Mobile-first layouts, lazy loading, code splitting, and accessible interaction patterns." },
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    shortTitle: "Backend",
    tagline: "Resilient Python APIs, multi-tenant access control, and high-throughput business logic.",
    skills: [
      { name: "Python", context: "Primary language for backend microservices, data pipelines, ML workflows, and LLM orchestration." },
      { name: "FastAPI", context: "Async REST APIs, SSE streaming endpoints, OpenAPI schemas, and Pydantic validation." },
      { name: "Django", context: "Full-featured backend services, scheduled background ingestion jobs, and ORM modeling." },
      { name: "Django REST Framework", context: "Structured serializers, viewsets, and high-performance advertising analytics endpoints." },
      { name: "REST APIs", context: "Clean resource modeling, third-party LMS syncs, and rate-limited gateways." },
      { name: "Authentication", context: "Stateless JWT workflows, session monitoring, and adaptive ML-backed authentication research." },
      { name: "Authorization", context: "Hybrid RBAC and ABAC policies enforcing strict college-level multi-tenant isolation." },
    ],
  },
  {
    id: "infra",
    title: "Database & Infrastructure",
    shortTitle: "Data & Cloud",
    tagline: "Indexed relational databases, containerized deployments, and reliable CI/CD delivery.",
    skills: [
      { name: "PostgreSQL", context: "Relational SaaS schemas, SQLAlchemy ORM modeling, and test-case storage." },
      { name: "MySQL", context: "Compound indexing and N+1 query elimination delivering 40% faster execution." },
      { name: "MongoDB", context: "Flexible document storage for unstructured application data." },
      { name: "Docker", context: "Containerized FastAPI/React services for consistent production deployments." },
      { name: "Git", context: "Branch workflows, GitHub Actions CI/CD automation, and clean collaborative codebases." },
      { name: "Cloud Technologies", context: "Production deployments on AWS (EC2, S3, RDS), Nginx reverse proxies, and Linux servers." },
    ],
  },
];

export type ProjectCaseStudy = {
  slug: string;
  title: string;
  category: "Production SaaS" | "GenAI & RAG" | "AI Security" | "Developer Tools";
  badge: string;
  featured: boolean;
  tagline: string;
  problem: string;
  solution: string;
  contribution: string;
  architecture: string;
  challenges: string;
  results: string[];
  tech: string[];
  flowNodes: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
};

export const projects: ProjectCaseStudy[] = [
  {
    slug: "webhise-platform",
    title: "WebHise Career & Compiler SaaS",
    category: "Production SaaS",
    badge: "Live Production · Webvoid",
    featured: true,
    tagline: "All-in-one career-readiness platform with an AI-assisted online compiler, job tracker, and ATS checker.",
    problem:
      "Students and early-career developers had to switch across disconnected tools for coding practice, online compilation, ATS resume checks, and job tracking.",
    solution:
      "A unified multi-product SaaS platform combining an online code compiler, structured coding challenges, job portal, job tracker, resume builder, ATS checker, and learning modules.",
    contribution:
      "Built end-to-end React/TypeScript frontend and FastAPI/PostgreSQL backend features, implemented JWT + hybrid RBAC/ABAC with rate limiting, built SSE LLM streaming, and created an LLM utility converting PostgreSQL test fixtures across languages.",
    architecture:
      "React + TypeScript client -> FastAPI API gateway (JWT + RBAC/ABAC + Rate Limiter) -> PostgreSQL via SQLAlchemy + Code Execution Runner + OpenAI/Groq SSE stream -> Dockerized deployment on AWS (EC2, S3, RDS).",
    challenges:
      "Handling multi-language code execution latency, strict multi-role permissions across modules, and converting legacy test fixtures consistently across languages.",
    results: [
      "Live production SaaS deployed at webhise.webvoidtechnologies.com",
      "AI-assisted online compiler, coding challenges, ATS checker, and job tracker in one platform",
      "Reduced manual test-fixture rewriting effort by 80% with LLM automation",
      "Connected 40+ hours of video learning & 5,400+ interview questions for Webvoid Academy",
    ],
    tech: ["React.js", "TypeScript", "FastAPI", "PostgreSQL", "SQLAlchemy", "RBAC/ABAC", "Docker", "AWS"],
    flowNodes: ["React TS Client", "FastAPI + RBAC", "Compiler Engine", "PostgreSQL / AWS"],
    liveUrl: "https://webhise.webvoidtechnologies.com/",
    image: "/profile.jpg",
  },
  {
    slug: "multi-tenant-rag",
    title: "Multi-Tenant Academic RAG Chatbot",
    category: "GenAI & RAG",
    badge: "Production · Webvoid",
    featured: true,
    tagline: "College-isolated multimodal RAG assistant querying PDFs, TXT, images, and documents via Weaviate.",
    problem:
      "Academic institutions needed students to ask natural-language questions over heterogeneous course materials without risking cross-college data leakage.",
    solution:
      "A multi-tenant RAG platform ingesting PDFs, text files, images, and documents into tenant-isolated Weaviate vector collections with multi-LLM response generation.",
    contribution:
      "Designed and built the document ingestion, embedding, and semantic search pipeline on Weaviate, integrated OpenAI, Gemini, and DeepSeek APIs, enforced college-level RBAC data isolation, and built responsive React dashboards.",
    architecture:
      "Document Upload (PDF/TXT/Image/Doc) -> Ingestion & Chunking Worker -> Embedding Generation -> Weaviate Tenant Vector Store -> RBAC-verified Semantic Search -> Multi-LLM Orchestrator (OpenAI / Gemini / DeepSeek) -> React Streaming Chat UI.",
    challenges:
      "Maintaining strict college-level multi-tenancy across vector embeddings while delivering consistent, grounded citations across diverse file formats.",
    results: [
      "Deployed in production with strict college-level multi-tenant RBAC isolation",
      "Supports PDF, TXT, image, and document ingestion workflows",
      "Multi-LLM support across OpenAI, Gemini, and DeepSeek with CI/CD monitoring",
    ],
    tech: ["FastAPI", "Weaviate", "RAG", "OpenAI", "Gemini", "DeepSeek", "React.js", "TypeScript", "CI/CD"],
    flowNodes: ["PDF / Img / Doc", "Embeddings", "Weaviate Tenant", "Multi-LLM + RBAC"],
  },
  {
    slug: "ai-interview-bot",
    title: "AI-Powered Interview Bot",
    category: "GenAI & RAG",
    badge: "Production · Webvoid",
    featured: true,
    tagline: "Resume-aware interactive technical interviewer with LLM-driven question generation and evaluation.",
    problem:
      "Generic static mock interviews fail to adapt to a candidate's actual projects, tech stack, and real-time answers.",
    solution:
      "An interactive AI interview platform that parses uploaded resumes, tailors role-specific questions, conducts multi-turn interviews, and evaluates responses.",
    contribution:
      "Built the resume analysis workflow, prompt orchestration pipelines, error-handled LLM evaluation loops, and real-time React/TypeScript interactive interview UI.",
    architecture:
      "Resume Upload -> Structured Resume Parser -> Context-Aware Prompt Orchestrator -> Streaming Interview Session (SSE) -> Rubric-Based LLM Evaluator -> Candidate Feedback Dashboard.",
    challenges:
      "Keeping follow-up questions contextually grounded in both the candidate's resume and prior answers while maintaining low-latency conversational flow.",
    results: [
      "Automated end-to-end resume parsing, personalized interviewing, and response evaluation",
      "Delivered reusable React/TypeScript dashboard components and resilient LLM error handling",
    ],
    tech: ["React.js", "TypeScript", "FastAPI", "LLM APIs", "Prompt Engineering", "SSE"],
    flowNodes: ["Resume Upload", "Context Parser", "Prompt Orchestrator", "LLM Evaluator"],
  },
  {
    slug: "continuous-user-auth",
    title: "Intelligent Continuous User Authentication",
    category: "AI Security",
    badge: "In Progress · AI Security",
    featured: true,
    tagline: "Behavioral biometrics platform using Isolation Forest anomaly detection for adaptive session security.",
    problem:
      "Traditional one-time login checks (password/JWT) cannot detect session hijacking or account takeover after initial authentication.",
    solution:
      "A continuous authentication engine monitoring behavioral session signals, scoring risk in real time via ML anomaly detection, and triggering adaptive security challenges.",
    contribution:
      "Architecting the full-stack telemetry collector in React/TypeScript, FastAPI ingestion endpoints, PostgreSQL session store, and scikit-learn Isolation Forest scoring pipeline.",
    architecture:
      "React Session Telemetry Capture -> FastAPI Async Collector -> Feature Extraction -> Scikit-learn Isolation Forest Model -> Dynamic Risk Engine -> Adaptive Auth Policy + PostgreSQL Audit Log.",
    challenges:
      "Separating natural user behavior variations from true session anomalies without introducing false-positive friction.",
    results: [
      "Implemented continuous session monitoring and Isolation Forest anomaly scoring pipeline",
      "Built adaptive risk-scoring architecture backed by FastAPI and PostgreSQL",
    ],
    tech: ["React.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Scikit-learn", "Isolation Forest"],
    flowNodes: ["Session Signals", "FastAPI Collector", "Isolation Forest", "Adaptive Policy"],
    githubUrl: "https://github.com/Rajesh2961",
  },
  {
    slug: "nl-to-sql-webpage-gen",
    title: "AI NL-to-SQL & Webpage Generator",
    category: "Developer Tools",
    badge: "Open Source · Multimodal",
    featured: true,
    tagline: "Safe natural-language-to-SQL engine with validation retries plus screenshot-to-HTML/CSS generation.",
    problem:
      "Non-technical users struggle to write safe SQL queries, while frontend developers spend repetitive effort scaffolding initial layouts from UI screenshots.",
    solution:
      "Two integrated AI workflows: a read-only NL-to-SQL generator with automated validation/retry loops, and a multimodal vision tool converting screenshots into HTML/CSS.",
    contribution:
      "Built the FastAPI + SQLAlchemy backend, read-only SQL safety validator and retry workflow, schema browser, query history, and multimodal preview + ZIP exporter.",
    architecture:
      "Plain-English Prompt -> Groq LLM SQL Generator -> Read-Only AST/Execution Validator (Retry Loop) -> SQLite Schema Explorer | Screenshot Upload -> Vision Model -> HTML/CSS Live Preview & ZIP Export.",
    challenges:
      "Guaranteeing strictly read-only SQL execution and automatically recovering when an initial LLM-generated query references edge-case schema columns.",
    results: [
      "Safe read-only SQL generation with schema browsing and query history",
      "Interactive browser preview and one-click ZIP export for generated webpages",
    ],
    tech: ["FastAPI", "SQLAlchemy", "SQLite", "Jinja2", "Groq API", "Vision LLMs"],
    flowNodes: ["NL / Screenshot", "Groq / Vision LLM", "SQL Validator", "Preview & ZIP"],
    githubUrl: "https://github.com/Rajesh2961",
  },
  {
    slug: "ai-software-design-gen",
    title: "AI Software Design & Diagram Generator",
    category: "Developer Tools",
    badge: "Open Source · Architecture",
    featured: true,
    tagline: "Transforms plain project descriptions into 8 synchronized software architecture and database artifacts.",
    problem:
      "Early-stage software planning requires manually authoring flowcharts, UML, ER diagrams, REST API specs, and SQL schemas across separate tools.",
    solution:
      "A unified web application that converts a project description into 8 technical artifacts with live in-browser rendering and multi-format exports.",
    contribution:
      "Designed modular prompts and Flask REST endpoints producing mind maps, UML, flowcharts, ER diagrams, architecture diagrams, REST specs, and SQL schemas with Mermaid.js & PlantUML rendering.",
    architecture:
      "Project Spec Input -> Flask Modular Prompt Endpoints -> Groq API -> Syntax Sanitizer -> In-Browser Mermaid.js & PlantUML Renderer -> Export Engine (Mermaid / PlantUML / SVG / PNG / SQL).",
    challenges:
      "Ensuring LLM-generated Mermaid and PlantUML syntax consistently parses cleanly for live browser rendering.",
    results: [
      "Generates 8 software design artifacts from a single project specification",
      "Supports live browser rendering and exports to Mermaid, PlantUML, SVG, PNG, and SQL",
    ],
    tech: ["Flask", "Groq API", "Mermaid.js", "PlantUML", "Tailwind CSS", "JavaScript"],
    flowNodes: ["Project Prompt", "Modular Prompts", "Mermaid / PlantUML", "SVG / PNG / SQL"],
    githubUrl: "https://github.com/Rajesh2961",
  },
  {
    slug: "ai-course-assistant",
    title: "AI Course Assistant (RAG)",
    category: "GenAI & RAG",
    badge: "Open Source · LangChain",
    featured: false,
    tagline: "Conversational course assistant using ChromaDB embeddings, LangChain memory, and streaming chat UI.",
    problem: "Learners lose momentum searching lengthy lecture notes and PDFs for targeted concept explanations.",
    solution: "Chunked document RAG pipeline with OpenAI embeddings in ChromaDB and multi-turn LangChain memory.",
    contribution: "Built the ingestion pipeline, FastAPI + LangChain backend, React chat interface, and Docker setup.",
    architecture: "Course Docs -> Chunker + OpenAI Embeddings -> ChromaDB -> LangChain Multi-Turn Retriever -> FastAPI -> React UI.",
    challenges: "Preserving conversational context across follow-up questions while staying grounded in retrieved chunks.",
    results: ["End-to-end containerized RAG assistant with multi-turn memory and streaming chat UI"],
    tech: ["LangChain", "FastAPI", "React", "ChromaDB", "OpenAI", "Docker"],
    flowNodes: ["Docs", "ChromaDB", "LangChain", "React Chat"],
    githubUrl: "https://github.com/Rajesh2961",
  },
  {
    slug: "ai-study-assistant",
    title: "AI Study Assistant",
    category: "GenAI & RAG",
    badge: "EdTech · OCR + FastAPI",
    featured: false,
    tagline: "Multiformat study companion generating summaries, interactive MCQs, and explanations from PDFs & images.",
    problem: "Study materials span PDFs, Office files, and photographed handwritten or slide images.",
    solution: "Unified text + Tesseract OCR extraction feeding Groq LLM workflows for summaries and interactive MCQs.",
    contribution: "Implemented multi-format PyMuPDF/Office parsers, Tesseract OCR pipeline, FastAPI endpoints, and Pytest suite.",
    architecture: "Multi-Format Upload -> PyMuPDF / Tesseract OCR -> Groq LLM Generator -> Interactive MCQ & Summary UI.",
    challenges: "Extracting clean text from mixed scanned images and tabular slide decks.",
    results: ["Supports PDF, Word, PowerPoint, Excel, and OCR image extraction with automated Pytest coverage"],
    tech: ["FastAPI", "Groq", "PyMuPDF", "Tesseract OCR", "Pytest"],
    flowNodes: ["PDF / Img", "PyMuPDF + OCR", "Groq LLM", "MCQs & Notes"],
  },
  {
    slug: "ai-college-assistant",
    title: "AI College Assistant",
    category: "GenAI & RAG",
    badge: "RAG · Web Scraping",
    featured: false,
    tagline: "Institutional assistant grounded in scraped official college pages via MiniLM embeddings in ChromaDB.",
    problem: "Prospective students struggle to navigate scattered college web pages for admissions, fees, and placements.",
    solution: "Automated BeautifulSoup scraper feeding Sentence Transformer embeddings in ChromaDB for grounded Q&A.",
    contribution: "Built the scraping pipeline, ChromaDB vector store, LangChain retrieval, and Flask interface.",
    architecture: "Official Web Pages -> BeautifulSoup Scraper -> MiniLM Embeddings -> ChromaDB -> Groq Grounded Q&A.",
    challenges: "Cleaning noisy HTML navigation boilerplate before embedding institutional facts.",
    results: ["Grounded responses covering courses, admissions, fees, placements, and contacts"],
    tech: ["Flask", "LangChain", "ChromaDB", "Sentence Transformers", "BeautifulSoup", "Groq"],
    flowNodes: ["Scraper", "MiniLM", "ChromaDB", "Grounded LLM"],
  },
];

export type ArchitectureSystem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  nodes: Array<{
    id: string;
    label: string;
    layer: string;
    detail: string;
  }>;
  highlights: string[];
};

export const architectureSystems: ArchitectureSystem[] = [
  {
    id: "rag",
    title: "Multi-Tenant RAG Pipeline",
    subtitle: "Weaviate · Multi-LLM Routing · College RBAC",
    description:
      "How documents across PDF, TXT, and images are securely ingested, embedded, scoped by tenant permissions, and streamed back via OpenAI, Gemini, or DeepSeek.",
    nodes: [
      { id: "ingest", label: "Multimodal Ingestion", layer: "Input Layer", detail: "Parses PDF, TXT, Office documents, and OCR images into normalized, metadata-tagged text chunks." },
      { id: "embed", label: "Vector Indexing", layer: "Weaviate Store", detail: "Generates dense embeddings stored in tenant-isolated Weaviate collections with strict college namespace keys." },
      { id: "rbac", label: "RBAC + Retrieval", layer: "Security Guard", detail: "Validates JWT claims and role permissions before executing semantic top-k retrieval." },
      { id: "llm", label: "Multi-LLM Stream", layer: "Orchestration", detail: "Routes grounded context to OpenAI, Gemini, or DeepSeek and streams tokens via Server-Sent Events (SSE)." },
    ],
    highlights: [
      "Strict college-level multi-tenancy preventing cross-tenant retrieval leakage",
      "Unified provider abstraction supporting OpenAI, Gemini, and DeepSeek",
      "Resilient error handling, retries, and incremental SSE rendering in React",
    ],
  },
  {
    id: "compiler",
    title: "Online Compiler Execution Flow",
    subtitle: "WebHise · Sandboxed Execution · Automated Evaluation",
    description:
      "How user code moves securely from the React editor through authenticated FastAPI gateways into isolated execution containers and returns test-case verdicts.",
    nodes: [
      { id: "editor", label: "React TS Editor", layer: "Client Tier", detail: "Captures source code, language selection, and custom stdin/test suites with instant state feedback." },
      { id: "gateway", label: "FastAPI Gateway", layer: "Auth & Limits", detail: "Enforces JWT verification, hybrid RBAC/ABAC module permissions, and API rate limiting." },
      { id: "runner", label: "Execution Sandbox", layer: "Execution Engine", detail: "Compiles and runs untrusted submissions across multiple languages inside isolated sandboxes." },
      { id: "postgres", label: "PostgreSQL + AWS", layer: "Persistence", detail: "Evaluates outputs against stored PostgreSQL test cases and persists submission telemetry on AWS RDS." },
    ],
    highlights: [
      "Automated test-case evaluation across multiple programming languages",
      "LLM-assisted utility converts PostgreSQL test fixtures across languages (80% less manual effort)",
      "Containerized via Docker and deployed across AWS EC2, S3, and RDS",
    ],
  },
  {
    id: "interview",
    title: "Real-Time AI Interview Pipeline",
    subtitle: "Resume Parsing · Prompt Orchestration · SSE",
    description:
      "How candidate resumes are analyzed to drive dynamic, multi-turn technical interviews and structured rubric scoring in real time.",
    nodes: [
      { id: "resume", label: "Resume Extractor", layer: "Document Input", detail: "Extracts skills, experience, and project claims from uploaded candidate resumes." },
      { id: "prompt", label: "Prompt Orchestrator", layer: "Context Engine", detail: "Synthesizes personalized interview questions tailored to candidate background and target role." },
      { id: "stream", label: "SSE Response Stream", layer: "Real-Time UX", detail: "Streams interviewer prompts and follow-ups incrementally to the React dashboard." },
      { id: "eval", label: "LLM Evaluator", layer: "Scoring Layer", detail: "Assesses technical accuracy, clarity, and depth into structured feedback." },
    ],
    highlights: [
      "Personalized question generation grounded in each candidate's uploaded resume",
      "Low-latency interactive React/TypeScript interview interface",
      "Fault-tolerant LLM orchestration with structured output validation",
    ],
  },
  {
    id: "ads-ml",
    title: "Automated Ads & Async ML Backend",
    subtitle: "Django REST · Cron · Compound MySQL Indexes",
    description:
      "How daily Amazon Ads ingestion pipelines and asynchronous ML prediction endpoints were optimized for CreateAiGenie.",
    nodes: [
      { id: "cron", label: "Scheduled Cron Jobs", layer: "Ingestion", detail: "Automated daily workers pulling Amazon Ads telemetry without manual intervention." },
      { id: "drf", label: "Django REST Workers", layer: "API Processing", detail: "Normalizes, validates, and batches advertising records through clean DRF contracts." },
      { id: "mysql", label: "Indexed MySQL Store", layer: "Query Engine", detail: "Compound indexes and N+1 query elimination boosting query execution speed by 40%." },
      { id: "ml", label: "Async ML Workflows", layer: "Predictions", detail: "Non-blocking prediction endpoints and leaner response contracts cutting page-load time by 25%." },
    ],
    highlights: [
      "Reduced manual operational data-ingestion effort by 70%",
      "Improved MySQL query execution speed by 40% via compound indexing & N+1 elimination",
      "Reduced average frontend page-load latency by 25%",
    ],
  },
];

export type ServiceItem = {
  id: string;
  projectType: string;
  title: string;
  problemSolved: string;
  deliverables: string[];
  ctaLabel: string;
};

export const services: ServiceItem[] = [
  {
    id: "ai-apps",
    projectType: "AI / RAG Application",
    title: "AI Application & LLM Integration",
    problemSolved:
      "Turn manual, slow knowledge workflows into reliable AI products—grounded in your documents with controlled hallucinations and clean streaming UX.",
    deliverables: ["Multi-LLM integrations (OpenAI, Claude, Gemini, Groq)", "Streaming SSE chat & agent interfaces", "Evaluation & retry guardrails"],
    ctaLabel: "Discuss Your Project",
  },
  {
    id: "rag-chatbots",
    projectType: "AI / RAG Application",
    title: "AI Chatbot & RAG Knowledge Systems",
    problemSolved:
      "Let customers, students, or internal teams search across PDFs, docs, and databases in natural language with strict tenant-level access control.",
    deliverables: ["Weaviate / ChromaDB vector pipelines", "Multimodal PDF & OCR ingestion", "Role-based access & source citations"],
    ctaLabel: "Request a Consultation",
  },
  {
    id: "saas-dev",
    projectType: "Full-Stack SaaS",
    title: "Full-Stack SaaS & MVP Development",
    problemSolved:
      "Go from product concept to a production-ready SaaS application with clean UI, secure authentication, database architecture, and cloud deployment.",
    deliverables: ["React / Next.js + TypeScript frontend", "FastAPI or Django backend + PostgreSQL", "JWT, RBAC/ABAC & Docker/AWS deploy"],
    ctaLabel: "Discuss Your Project",
  },
  {
    id: "web-redesign",
    projectType: "Custom Web App / Redesign",
    title: "Custom Web Apps & Product Redesign",
    problemSolved:
      "Replace outdated, sluggish interfaces with modern, responsive, high-conversion web experiences engineered for speed and clarity.",
    deliverables: ["Responsive React / Tailwind interfaces", "Performance optimization & code splitting", "Accessible dark & light design systems"],
    ctaLabel: "Get in Touch",
  },
  {
    id: "backend-api",
    projectType: "Python Backend & API",
    title: "Backend, API & Query Optimization",
    problemSolved:
      "Eliminate API bottlenecks, N+1 queries, and fragile data pipelines holding back your product dashboards and user growth.",
    deliverables: ["FastAPI / Django REST APIs", "PostgreSQL / MySQL indexing & tuning", "Third-party API & webhook integrations"],
    ctaLabel: "Request a Consultation",
  },
  {
    id: "automation",
    projectType: "Automation & Internal Tools",
    title: "Business Process Automation",
    problemSolved:
      "Replace repetitive manual spreadsheet, reporting, and data-sync tasks with scheduled background workers and automated pipelines.",
    deliverables: ["Scheduled Python / Cron ingestion pipelines", "LLM-assisted document & data processing", "Clean internal admin dashboards"],
    ctaLabel: "Get in Touch",
  },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
