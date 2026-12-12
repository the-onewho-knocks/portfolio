// Content data sourced from github.com/the-onewho-knocks
export const REPOS = [
  {
    name:"researchmate",
    lang:"Python", color:"#3572A5", stars:14, forks:2,
    desc:"An AI-powered academic research assistant featuring RAG, semantic paper retrieval, automated citation synthesis, and multi-agent paper exploration with FastAPI and LangGraph.",
    url:"https://github.com/the-onewho-knocks/researchmate", arch:true
  },
  {
    name:"HexaFinance",
    lang:"TypeScript", color:"#3178c6", stars:17, forks:1,
    desc:"A financial simulation platform built around Clean / Hexagonal Architecture — a Go core paired with a Python FastAPI + LangGraph multi-agent research service for portfolio analysis.",
    url:"https://github.com/the-onewho-knocks/HexaFinance", arch:true
  },
  {
    name:"PipelineForge",
    lang:"Go", color:"#00add8", stars:9, forks:0,
    desc:"A production-style backend data pipeline: scrapes source data, queues jobs through RabbitMQ, processes them asynchronously with worker pools, and lands structured results in PostgreSQL with Prometheus metrics.",
    url:"https://github.com/the-onewho-knocks/PipelineForge", arch:true
  },
  {
    name:"no-as-a-service-in-go",
    lang:"Go", color:"#00add8", stars:11, forks:0,
    desc:"A small, sharp API that hands back a random, realistic-sounding rejection reason — a witty 'no' generator built entirely in Go.",
    url:"https://github.com/the-onewho-knocks/no-as-a-service-in-go"
  },
  {
    name:"grid-wars",
    lang:"JavaScript", color:"#f1e05a", stars:6, forks:0,
    desc:"A distributed, real-time shared canvas built to hold up under hundreds of concurrent editors, with an emphasis on low-latency state sync and resilient conflict handling.",
    url:"https://github.com/the-onewho-knocks/grid-wars"
  },
  {
    name:"finance-sentiment-analysis",
    lang:"Python", color:"#3572A5", stars:5, forks:0,
    desc:"An ML pipeline that pulls posts from Reddit's finance communities, classifies sentiment as positive / neutral / negative, and serves the results through a FastAPI backend with a live dashboard.",
    url:"https://github.com/the-onewho-knocks/finance-sentiment-analysis"
  },
  {
    name:"CodeSage",
    lang:"Python", color:"#3572A5", stars:8, forks:0,
    desc:"An AI-assisted DSA tutor that recognizes the pattern behind a problem, explains the idea in plain terms, and reveals hints one step at a time instead of handing over the full solution.",
    url:"https://github.com/the-onewho-knocks/CodeSage"
  }
];

export const SKILLS = {
  "Languages":["Go","Python","TypeScript","JavaScript","C++","Java","SQL"],
  "Backend & AI":["FastAPI","LangGraph","PyTorch","TensorFlow","Docker","Podman","RabbitMQ","Redis"],
  "Data & Databases":["PostgreSQL (pgvector)","MySQL","MongoDB","SQLite","Apache Iceberg","ClickHouse"],
  "Infra & Tools":["Linux (Fedora/KDE)","Git/GitHub","Nginx","Prometheus","Grafana","Postman","GitHub Actions"],
  "Cloud & Hosting":["Google Cloud","Vercel","Netlify","Render","Firebase"]
};

export const RESUME = {
  edu: [
    {
      org: "Dr. D. Y. Patil Institute of Engineering, Management and Research",
      date: "Jun 2023 – May 2027",
      sub: "B.E. Artificial Intelligence and Data Science (SGPA: 8.76 / 10)",
      loc: "Pune, Maharashtra"
    }
  ],
  exp: [
    {
      org: "Scalefull Technologies",
      date: "Jan 2026 – Feb 2026",
      sub: "Software Engineering Intern (Web Development - MERN)",
      loc: "Pune, Maharashtra",
      pts: [
        "Developed full-stack application features using React.js, Node.js, Express.js, and MongoDB.",
        "Integrated OpenAI models into web applications for AI-powered workflows and automation.",
        "Designed REST APIs, authentication systems, request validation, and error handling mechanisms."
      ]
    }
  ],
  oss: [
    {
      org: "ClickHouse (clickhouse-go)",
      date: "Jul 2026",
      sub: "Official ClickHouse Go Driver",
      url: "https://github.com/ClickHouse/clickhouse-go/pull/1902",
      pts: ["Eliminated panic-prone initialization paths and simplified server-version checks by replacing runtime YAML metadata parsing with constant-based minimum-version validation."]
    },
    {
      org: "Grafana (k6)",
      date: "Jul 2026",
      sub: "Open-source load testing tool",
      url: "https://github.com/grafana/k6/pull/6144",
      pts: ["Improved executor context lifecycle management by retaining and explicitly invoking deadline-context cancellation across cleanup paths."]
    },
    {
      org: "Apache Iceberg (iceberg-go)",
      date: "Jul 2026",
      sub: "Official Apache Iceberg Go Implementation",
      url: "https://github.com/apache/iceberg-go/pull/1528",
      pts: ["Fixed runtime panic in equality-delete planning for binary partition values via safe, type-sensitive partition comparison."]
    }
  ],
  proj: [
    {
      org: "ResearchMate — AI Academic Assistant",
      sub: "FastAPI · LangGraph · PostgreSQL pgvector · Docker",
      url: "https://github.com/the-onewho-knocks/researchmate",
      pts: ["Engineered multi-agent RAG workflow with vector embeddings, semantic search, and automated citation synthesis."]
    },
    {
      org: "HexaFinance — Financial Simulation",
      sub: "Go · TypeScript · FastAPI · LangGraph · Hexagonal Arch",
      url: "https://github.com/the-onewho-knocks/HexaFinance",
      pts: ["Implemented clean ports-and-adapters architecture with a Go API core and Python LLM agent microservice."]
    },
    {
      org: "PipelineForge — Distributed Pipeline",
      sub: "Go · RabbitMQ · Worker Pool · PostgreSQL · Prometheus",
      url: "https://github.com/the-onewho-knocks/PipelineForge",
      pts: ["High-throughput async job queuing with concurrent worker pools and real-time Prometheus telemetry."]
    }
  ],
  skills: [
    ["Languages", "Go, Python, TypeScript, JavaScript, C++, Java, SQL"],
    ["Backend & AI", "FastAPI, LangGraph, PyTorch, LangChain, RabbitMQ, Redis"],
    ["Databases", "PostgreSQL (pgvector), ClickHouse, Apache Iceberg, MySQL, MongoDB"],
    ["Cloud & Tools", "Linux (Fedora), Docker, Kubernetes, Nginx, Prometheus, Grafana, Git"]
  ]
};
