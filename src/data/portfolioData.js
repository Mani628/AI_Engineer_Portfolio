// ============================================================================
// RESUME DATA & CONFIGURATION
// ============================================================================

export const PROFILE = {
  name: "K Mani Balan",
  roles: ["LLM Engineer", "RAG Architect", "Backend Engineer"],
  location: "Bangalore, Karnataka, India",
  email: "manibalan47485@gmail.com",
  phone: "+91 6361509514",
  linkedin: "https://linkedin.com/in/k-mani-balan-5970a919b",
  summary:
    "AI & Backend Engineer specializing in production-grade LLM applications, RAG systems, FastAPI microservices, agent orchestration, vector databases, and low-latency AI inference for scalable intelligent platforms.",
  metrics: [
    {
      value: "~40%",
      label: "Retrieval Accuracy Boost",
      detail: "Hybrid RAG + Pinecone",
      accent: "cyan",
    },
    {
      value: "<1s",
      label: "Sub-Second p95 Latency",
      detail: "Controlled LLM Gateway",
      accent: "emerald",
    },
    {
      value: "~50%",
      label: "Lower Inference Cost",
      detail: "Routing & Prompt Mgmt",
      accent: "violet",
    },
    {
      value: "H100",
      label: "Serverless GPU Inference",
      detail: "Evo2 Model on Modal",
      accent: "cyan",
    },
  ],
};

export const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Architecture", href: "#architecture" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export const SYSTEM_STATUSES = [
  "GPUs: TOASTY",
  "WEIGHTS: LOADED",
  "HALLUCINATIONS: ZERO",
  "API: ALL 200 OK",
  "5XX: EXTINCT",
  "EDGE CASES: HANDLED",
  "BUGS: SQUASHED",
];

export const ARCHITECTURES = {
  documind: {
    id: "documind",
    name: "DocuMind",
    subtitle: "Real-Time Multimodal RAG AI Platform",
    company: "Seaker Systems Private Limited",
    endpoint: "POST /api/v1/documind/query/stream",
    telemetry: {
      latency: "420ms p95",
      throughput: "Multi-Tenant",
      costSavings: "-50% Inference",
    },
    nodes: [
      {
        id: "client",
        title: "Client & Ingestion",
        tag: "REST / SSE",
        icon: "Layers",
        color: "cyan",
        desc: "Multi-tenant client applications submitting PDFs, text, structured data, and real-time conversational queries.",
        specs: [
          "Document Ingestion APIs",
          "SSE Response Streaming",
          "Multi-Tenant Isolation",
        ],
      },
      {
        id: "fastapi",
        title: "FastAPI Microservices",
        tag: "Python Async",
        icon: "Server",
        color: "emerald",
        desc: "High-concurrency backend microservices handling request validation, embedding generation, and vector indexing.",
        specs: [
          "Async FastAPI Workers",
          "RESTful Service Mesh",
          "Dockerized Deployment",
        ],
      },
      {
        id: "langgraph",
        title: "LangGraph Policy Router",
        tag: "Agentic AI",
        icon: "GitBranch",
        color: "violet",
        desc: "Policy-driven agent orchestration dynamically routing user intent to knowledge retrieval, memory recall, or live web search.",
        specs: [
          "Intent-Based Routing",
          "Stateful Agent Graphs",
          "Dynamic Tool Execution",
        ],
      },
      {
        id: "rag",
        title: "Hybrid RAG & Memory",
        tag: "Pinecone + HF",
        icon: "Database",
        color: "cyan",
        desc: "Semantic chunking with HuggingFace Embeddings & Pinecone Vector DB paired with short-term conversational and long-term vector memory.",
        specs: [
          "~40% Retrieval Accuracy Gain",
          "Short & Long-Term Memory",
          "Semantic Chunking",
        ],
      },
      {
        id: "gateway",
        title: "GPT-4 Inference Gateway",
        tag: "Sub-Second p95",
        icon: "Cpu",
        color: "violet",
        desc: "Controlled LLM inference gateway implementing smart request routing, prompt management, and token streaming.",
        specs: [
          "Sub-Second p95 Latency",
          "~50% Lower Inference Cost",
          "Controlled Prompt Registry",
        ],
      },
    ],
  },
  vortex: {
    id: "vortex",
    name: "Vortex Lite",
    subtitle: "AI Platform for Real-Time Genomic Variant Scoring",
    company: "Rishabh Software",
    endpoint: "POST /api/v1/genomics/snv/score",
    telemetry: {
      latency: "High-Throughput",
      compute: "Modal H100 GPU",
      validation: "ClinVar Automated",
    },
    nodes: [
      {
        id: "react",
        title: "Interactive React UI",
        tag: "Frontend",
        icon: "Layers",
        color: "cyan",
        desc: "Interactive genomic analysis interface allowing researchers to submit custom SNVs and inspect pathogenicity scores.",
        specs: [
          "Custom SNV Input",
          "Real-Time Variant Visualization",
          "REST API Integration",
        ],
      },
      {
        id: "api",
        title: "Genomic REST API",
        tag: "Backend Service",
        icon: "Server",
        color: "emerald",
        desc: "Scalable backend services orchestrating variant analysis, genomic data retrieval, and asynchronous AI inference.",
        specs: [
          "Variant Analysis Endpoints",
          "Reference Sequence Validation",
          "Scalable Micro-Backend",
        ],
      },
      {
        id: "enrichment",
        title: "hg38 / UCSC / NCBI",
        tag: "Data Pipeline",
        icon: "Database",
        color: "cyan",
        desc: "Genomic data processing pipeline integrating hg38 genome assemblies with UCSC and NCBI APIs for rich variant annotation.",
        specs: [
          "hg38 Genome Assemblies",
          "UCSC & NCBI API Sync",
          "Sequence Context Enrichment",
        ],
      },
      {
        id: "modal",
        title: "Modal H100 Serverless",
        tag: "Evo2 Foundation",
        icon: "Cpu",
        color: "violet",
        desc: "Serverless NVIDIA H100 GPU inference cluster running the Evo2 foundation model for real-time SNV pathogenicity prediction.",
        specs: [
          "Evo2 Foundation Model",
          "Modal H100 Serverless GPUs",
          "High-Throughput Inference",
        ],
      },
      {
        id: "clinvar",
        title: "ClinVar Validation",
        tag: "Clinical QA",
        icon: "Shield",
        color: "emerald",
        desc: "Automated clinical validation workflow comparing AI-generated predictions against curated ClinVar annotations.",
        specs: [
          "Curated Clinical Benchmarking",
          "Model Interpretability",
          "Evaluation Accuracy Tracking",
        ],
      },
    ],
  },
};

export const EXPERIENCE = [
  {
    role: "IOT Software Engineer",
    company: "Seaker Systems Private Limited",
    period: "02/2025 – 08/2025",
    location: "Kochi, India",
    project: "DocuMind (Real-Time Multimodal RAG AI Platform)",
    tags: [
      "FastAPI",
      "LangGraph",
      "Pinecone",
      "HuggingFace",
      "GPT-4",
      "Microservices",
    ],
    highlights: [
      "Architected a production-grade AI platform using FastAPI, LangGraph, and microservices, enabling multi-tenant, low-latency LLM workflows and intelligent agent orchestration.",
      "Built a Hybrid RAG pipeline for PDFs, text, and structured data using HuggingFace Embeddings, Pinecone Vector Database, and semantic chunking, improving retrieval accuracy by ~40%.",
      "Implemented short-term conversational memory and long-term vector memory to support context-aware, multi-turn interactions across AI-powered workflows.",
      "Designed policy-driven agent routing to dynamically orchestrate knowledge retrieval, memory recall, and real-time web search based on user intent.",
      "Integrated GPT-4-class LLMs through a controlled inference gateway, implementing request routing, response streaming, and prompt management, achieving sub-second p95 latency and ~50% lower inference cost.",
      "Developed RESTful APIs for document ingestion, embedding generation, vector indexing, and AI-powered conversational retrieval, exposing scalable backend services for client applications.",
    ],
  },
  {
    role: "IOT Engineer",
    company: "Rishabh Software",
    period: "07/2023 – 01/2025",
    location: "Vadodara, Gujarat",
    project: "Vortex Lite (AI Platform for Real-Time Genomic Variant Scoring)",
    tags: [
      "Modal H100",
      "Evo2",
      "Python",
      "REST APIs",
      "hg38 / UCSC / NCBI",
      "ClinVar",
      "React",
    ],
    highlights: [
      "Designed and implemented the backend and AI inference pipeline, deploying the Evo2 foundation model on Modal H100 serverless GPUs for real-time SNV pathogenicity prediction with high-throughput inference.",
      "Built a genomic data processing pipeline, integrating hg38 genome assemblies, UCSC, and NCBI APIs to enrich variant annotation, supporting custom SNV analysis and reference sequence validation.",
      "Developed ClinVar validation workflows for automated comparison of AI-generated predictions against curated clinical annotations, improving model interpretability, prediction reliability, and evaluation accuracy.",
      "Developed RESTful APIs for variant analysis, genomic data retrieval, and AI inference services, enabling scalable backend integration while supporting a React interface for interactive analysis.",
    ],
  },
];

export const SKILLS = [
  {
    category: "Languages",
    accent: "cyan",
    items: ["Python", "Rust", "C", "C++", "SQL", "JavaScript"],
  },
  {
    category: "AI & ML",
    accent: "violet",
    items: [
      "FastAPI",
      "Flask",
      "Streamlit",
      "REST API",
      "SQLAlchemy",
      "Pinecone Vector DB",
      "HuggingFace Embeddings",
      "Retrieval-Augmented Generation (RAG)",
      "Semantic Search",
      "Real-Time Knowledge Retrieval",
      "LangGraph Agent Logic",
      "AI-driven Decision Routing",
    ],
  },
  {
    category: "Cloud",
    accent: "emerald",
    items: ["AWS", "Microsoft Azure"],
  },
  {
    category: "Architecture & Infra",
    accent: "cyan",
    items: [
      "Microservices",
      "Event-driven Architecture",
      "Edge-to-Cloud",
      "CI/CD Pipelines",
      "Docker",
    ],
  },
  {
    category: "Fundamentals",
    accent: "violet",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Design",
      "Software Architecture",
      "Problem Solving",
      "Edge Security",
      "OTA Updates",
    ],
  },
];

export const PROJECTS = [
  {
    title: "DocuMind",
    category: "Multimodal Hybrid RAG & Agentic Platform",
    status: "PRODUCTION",
    accent: "cyan",
    description:
      "Multi-tenant, low-latency LLM platform powered by FastAPI microservices, LangGraph policy-driven agent routing, Pinecone Hybrid RAG, and a controlled GPT-4 inference gateway.",
    metrics: [
      "~40% Retrieval Accuracy",
      "Sub-Second p95 Latency",
      "~50% Cost Reduction",
    ],
    stack: [
      "FastAPI",
      "LangGraph",
      "Pinecone",
      "HuggingFace",
      "GPT-4",
      "Docker",
    ],
  },
  {
    title: "Vortex Lite",
    category: "Serverless H100 Genomic AI Inference Pipeline",
    status: "PRODUCTION",
    accent: "violet",
    description:
      "Real-time SNV pathogenicity prediction engine deploying the Evo2 foundation model on Modal H100 serverless GPUs, enriched with hg38, UCSC, NCBI APIs, and automated ClinVar validation.",
    metrics: [
      "Modal H100 GPUs",
      "Evo2 Foundation Model",
      "Automated ClinVar QA",
    ],
    stack: ["Python", "Modal H100", "Evo2", "REST API", "UCSC/NCBI", "React"],
  },
  {
    title: "Nike Ecommerce Project",
    category: "Interactive Full-Flow Storefront",
    status: "FEATURED",
    accent: "emerald",
    description:
      "Responsive ecommerce storefront featuring an interactive product image slider, dynamic product selection (image, title, price, colors), real-time color & size switching, and a Buy Now payment modal flow.",
    metrics: [
      "Responsive Image Slider",
      "Dynamic Color & Size",
      "Integrated Payment Modal",
    ],
    stack: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Responsive UI",
      "Interactive Modals",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "B.E., Electronics & Communication Engineering (ECE)",
    institution: "Vidya Vikas Institute Of Engineering And Technology",
    location: "Mysore, Karnataka, India",
    period: "08/2019 – 05/2023",
    score: "8.2 CGPA",
  },
  {
    degree: "PU: PCMC (Physics, Chemistry, Mathematics, Computer Science)",
    institution: "Citizen PU College",
    location: "Nanjangud, Karnataka",
    period: "04/2017 – 03/2019",
    score: "79%",
  },
  {
    degree: "10th: CBSE",
    institution: "Citizen Public School",
    location: "Nanjangud, Karnataka, India",
    period: "03/2016 – 03/2017",
    score: "9.6 CGPA",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Generative AI & LLM Application Development",
    tag: "AI / LLM Systems",
    accent: "violet",
  },
  {
    title: "Building Production-Ready RAG Systems with LangChain & LangGraph",
    tag: "Agentic RAG",
    accent: "cyan",
  },
  {
    title: "AWS Cloud Practitioner",
    tag: "Cloud Infrastructure",
    accent: "emerald",
  },
];
