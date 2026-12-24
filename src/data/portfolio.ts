import { SkillGroup, Experience, Project, Education, Certification } from '../types';

// Source of truth: public/Ravi_Kumar_CV.pdf
export const personalInfo = {
  name: "Ravi Kumar",
  title: "Senior Software Engineer",
  experience: "5+ years",
  location: "India",
  phone: "+91 8295026938",
  email: "k.ravidahiya98@gmail.com",
  linkedin: "ravi-kumar-dahiya",
  github: "ravidahiya98",
  website: "https://devforges.com/",
  tagline: "building scalable, secure systems across fintech, fraud prevention and digital identity",
  summary:
    "Senior Software Engineer with 5+ years of experience building scalable, secure systems across fintech, fraud prevention, and digital identity using Java, Spring Boot, and microservices. Currently building a 3-D Secure (3DS) fraud-prevention platform with an AI-powered risk engine, used by major banks. Designs AI agents and multi-agent workflows with LLMs, MCP, RAG and GitHub Copilot custom agents to automate development, testing and production support. Led monolith-to-microservices migrations and designed event-driven systems."
};

export const highlights = ["Java & Spring Boot", "Microservices", "Agentic AI"];

export const achievements = [
  { label: "Scalability improvement from microservices migration", value: 40, suffix: "%" },
  { label: "Shorter deployment cycle time", value: 30, suffix: "%" },
  { label: "Fewer login-related production incidents", value: 35, suffix: "%" },
  { label: "Records processed securely in real time", value: 1, suffix: "M+" }
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming",
    items: ["Java", "Spring Boot", "Spring Framework", "Core Spring", "JPA", "Hibernate", "REST", "Microservices", "OOP", "Angular", "HTML/CSS"]
  },
  {
    category: "AI / GenAI",
    wide: true,
    items: ["Generative AI", "LLMs", "AI Agents", "Multi-Agent Systems", "Agentic Workflows", "MCP", "LangGraph", "LangChain", "RAG", "Qdrant", "Neo4j", "Prompt Engineering", "Context Engineering", "GitHub Copilot Custom Agents", "Ollama", "vLLM", "AI/ML Risk Scoring"]
  },
  { category: "Testing", items: ["Unit Testing", "Mockito", "JUnit 5", "Test Automation", "AI-assisted Test Generation"] },
  { category: "Tools & Frameworks", items: ["Maven", "RabbitMQ", "Postman", "Apache NiFi"] },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Oracle SQL", "Database Management"] },
  { category: "CI/CD", items: ["DevOps", "Git", "Jenkins", "Docker", "Kubernetes", "JIRA", "Cloud Technologies"] },
  {
    category: "Beyond code",
    wide: true,
    items: ["Leadership", "Documentation", "Agile", "Product Management", "CSPO", "Fraud Detection", "EMV 3-D Secure", "Production Support / On-call", "Event Management", "Continuous Improvement"]
  }
];

export const experience: Experience[] = [
  {
    company: "Outseer",
    position: "Senior Software Engineer 1",
    period: "May 2026 - Present",
    location: "Work from home",
    achievements: [
      "Develop and enhance Outseer 3-D Secure (3DS), a fraud prevention and detection platform that authenticates online card payments for many banks and financial institutions",
      "Delivered client-specific features for major banking clients, including Lloyds and Barclays, from requirements to production-ready releases",
      "Built enhancements across UI and backend services, delivering features end to end from design through deployment",
      "Integrated machine-learning risk scores from the Outseer Risk Engine into real-time decisions: frictionless or step-up challenge",
      "Designed a multi-agent AI coding assistant for the 3DS codebase with Copilot custom agents, MCP servers, local LLMs, RAG and LangGraph",
      "Built agentic workflows that generate test cases, triage regression failures and draft root-cause summaries from logs",
      "Own and maintain the automation test suites, adding coverage for new features and keeping regression runs stable before releases",
      "Provide application support and on-call coverage for Severity 1 production issues, finding root causes and restoring service quickly"
    ]
  },
  {
    company: "Paytm",
    position: "Senior Software Engineer",
    period: "Apr 2025 - Apr 2026",
    location: "Noida, India",
    achievements: [
      "Defined the solution architecture for migrating a legacy monolith to domain-driven microservices, improving scalability by 40% and cutting deployment cycle time by 30%",
      "Led a team of 6 engineers through requirement analysis and solution design, reducing technical debt by 25%",
      "Added LLM-generated, personalised campaign messages to CPASS, with prompt templates and guardrails for brand and compliance checks",
      "Built AI agents that generate API contract tests, summarise delivery failures and answer support queries with RAG",
      "Designed a centralized Access Management service for distributed services",
      "Implemented secure SSO with Okta: 99.9% authentication success and 35% fewer login-related production incidents",
      "Standardized API contracts and reusable components to speed up onboarding of new microservices",
      "Set up Jenkins CI/CD pipelines, performance baselines and production monitoring with DevOps and QA, reducing post-release defects by 18%",
      "Optimized SQL queries and tuned backend performance to support increased traffic"
    ]
  },
  {
    company: "IDEMIA",
    position: "Software Engineer",
    period: "Oct 2021 - Apr 2025",
    location: "Noida, India",
    achievements: [
      "Designed and delivered data processing solutions enabling secure real-time processing of over 1 million records within strict SLAs",
      "Executed a zero-downtime database migration from MongoDB to PostgreSQL, eliminating 85% of manual effort",
      "Automated CI/CD with Jenkins, Docker and Kubernetes, reducing deployment failures by 30% and raising test coverage to 90%+",
      "Contributed to performance optimization, debugging and production support for large-scale identity management platforms"
    ]
  }
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Agentic AI Coding Assistant",
    client: "Outseer",
    description:
      "GitHub Copilot custom agents and sub-agents backed by local MCP servers for code context, API contracts and architecture graphs.",
    technologies: ["Agentic AI", "MCP", "RAG", "LangGraph", "Qdrant", "Ollama", "vLLM", "GitHub Copilot"],
    impact: "Tiered context and per-agent tool subsetting keep token use low.",
    features: [
      "Local MCP servers that expose code structure, OpenAPI contracts and architecture graphs",
      "Vector search over the codebase with Qdrant (RAG)",
      "LangGraph orchestration with local LLM inference"
    ]
  },
  {
    id: 2,
    title: "3-D Secure (3DS)",
    client: "Outseer",
    description:
      "An EMV® 3-D Secure Access Control Server that uses the Outseer Global Data Network and advanced analytics to assess transaction risk.",
    technologies: ["Java", "Spring Boot", "Angular", "Test Automation", "Fraud Detection"],
    impact:
      "Handles over a billion transactions a year across Visa Secure, Mastercard Identity Check, American Express SafeKey and other card programs, with over 95% transaction success and over 98.5% fraud detection.",
    features: [
      "AI-powered Outseer Risk Engine for real-time risk assessment",
      "Client-specific features for major banks",
      "Automated regression suites guarding every release"
    ]
  },
  {
    id: 3,
    title: "Campaign Processing as a Service (CPASS)",
    client: "Liberty Latin America",
    description:
      "Paytm's platform for large campaigns across WhatsApp, SMS, email and push, with AI-generated personalised content.",
    technologies: ["Java", "Spring Boot", "LLMs", "Microservices", "REST APIs"],
    impact: "Improved delivery reliability, reduced operational effort and drove higher customer engagement."
  },
  {
    id: 4,
    title: "Data Decryption Utility",
    client: "MASCOM",
    description:
      "A high-performance utility that decrypts large datasets and their associated documents swiftly and securely.",
    technologies: ["Java", "Spring Boot", "MongoDB", "Security"],
    features: ["Swift decryption of large datasets", "Secure document handling", "Batch processing"]
  },
  {
    id: 5,
    title: "Consistency Tool",
    client: "MXGA",
    description:
      "Detects and resolves data inconsistencies between MBSS and IBRS, ensuring data integrity across large datasets.",
    technologies: ["Java", "Spring Boot", "Data Processing"],
    impact: "Ensured data integrity and efficient processing of large datasets."
  },
  {
    id: 6,
    title: "IdManage",
    client: "IDEMIA",
    description:
      "A scalable user enrollment and authentication platform providing end-to-end digital identity lifecycle management.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Authentication"],
    features: ["End-to-end digital identity lifecycle management", "Secure, efficient operations"]
  },
  {
    id: 7,
    title: "Biometric Recognition System (IBRS)",
    client: "IDEMIA",
    description:
      "An Automated Biometric Identification System (ABIS) for accurate biometric recognition.",
    technologies: ["Java", "Biometrics", "Machine Learning"],
    features: ["Quality inspection", "Authentication", "Identity duplication prevention"]
  }
];

export const education: Education[] = [
  {
    degree: "B.Tech, Computer Science Engineering",
    institution: "Hindu College of Engineering",
    period: "2017-2021",
    gpa: "7.67/10"
  }
];

export const certifications: Certification[] = [
  {
    name: "Certified Scrum Product Owner (CSPO)",
    issuer: "Scrum Alliance"
  }
];
