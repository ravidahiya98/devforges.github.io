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
  website: "https://devforges.com/",
  tagline: "building scalable, secure systems across fintech, fraud prevention and digital identity",
  summary:
    "Senior Software Engineer with 5+ years of experience building scalable, secure systems across fintech, fraud prevention, and digital identity using Java, Spring Boot, and microservices. Currently building features for a 3-D Secure (3DS) fraud-prevention platform used by major banks, with experience in full-stack delivery, test automation, production support, solution design, and client communication. Led monolith-to-microservices migrations and designed event-driven systems."
};

export const highlights = ["Fraud prevention", "Java & Spring Boot", "Microservices"];

export const achievements = [
  { label: "Scalability improvement from microservices migration", value: 40, suffix: "%" },
  { label: "Shorter deployment cycle time", value: 30, suffix: "%" },
  { label: "Fewer login-related production incidents", value: 35, suffix: "%" },
  { label: "Records processed securely in real time", value: 1, suffix: "M+" }
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming",
    items: ["Java", "Spring Boot", "Spring Framework", "Core Spring", "JPA", "Hibernate", "REST", "Microservices", "OOP", "AI/ML", "Angular", "HTML/CSS"]
  },
  { category: "Testing", items: ["Unit Testing", "Mockito", "JUnit 5", "Test Automation"] },
  { category: "Tools & Frameworks", items: ["Maven", "RabbitMQ", "Postman", "Apache NiFi"] },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Oracle SQL", "Database Management"] },
  { category: "CI/CD", items: ["DevOps", "Git", "Jenkins", "Docker", "Kubernetes", "JIRA", "Cloud Technologies"] },
  {
    category: "Beyond code",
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
      "Designed a centralized Access Management service for authentication and authorization across distributed services",
      "Implemented secure SSO with Okta: 99.9% authentication success and 35% fewer login-related production incidents",
      "Developed standardized API contracts and reusable backend components to speed up onboarding of new microservices",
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
    title: "3-D Secure (3DS)",
    client: "Outseer",
    description:
      "An EMV® 3-D Secure Access Control Server that combines consortium intelligence from the Outseer Global Data Network with advanced analytics to assess transaction risk.",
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
    id: 2,
    title: "Campaign Processing as a Service (CPASS)",
    client: "Liberty Latin America",
    description:
      "Paytm's campaign platform for running large-scale customer campaigns across WhatsApp, SMS, email and push notifications.",
    technologies: ["Java", "Spring Boot", "Microservices", "REST APIs"],
    impact: "Improved delivery reliability, reduced operational effort and drove higher customer engagement."
  },
  {
    id: 3,
    title: "Data Decryption Utility",
    client: "MASCOM",
    description:
      "A high-performance utility that decrypts large datasets and their associated documents swiftly and securely.",
    technologies: ["Java", "Spring Boot", "MongoDB", "Security"],
    features: ["Swift decryption of large datasets", "Secure document handling", "Batch processing"]
  },
  {
    id: 4,
    title: "Consistency Tool",
    client: "MXGA",
    description:
      "Detects and resolves data inconsistencies between MBSS and IBRS, ensuring data integrity across large datasets.",
    technologies: ["Java", "Spring Boot", "Data Processing"],
    impact: "Ensured data integrity and efficient processing of large datasets."
  },
  {
    id: 5,
    title: "IdManage",
    client: "IDEMIA",
    description:
      "A scalable user enrollment and authentication platform providing end-to-end digital identity lifecycle management.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Authentication"],
    features: ["End-to-end digital identity lifecycle management", "Secure, efficient operations"]
  },
  {
    id: 6,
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
