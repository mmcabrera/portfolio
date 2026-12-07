// Single source of truth for the site. The home page, /resume and the
// "Ask my résumé" search all read from here.

export const profile = {
  name: "Michael Cabrera",
  title: "Senior AI Engineer",
  email: "magic7progression@gmail.com",
  location: "Hopewell Junction, New York",
  linkedin: "https://www.linkedin.com/in/michael-cabrera-22235240a",
  github: "https://github.com/mmcabrera",
  summary: [
    "Senior AI Engineer with 2+ years of software engineering experience and a B.S. in Software Engineering from the University at Buffalo, focused on AI training and LLM evaluation. Evaluates AI-generated code and technical responses, identifies errors, fact-checks claims, and applies rubric-based grading and data annotation for model training. Builds LLM-powered agents and RAG pipelines with strong prompt engineering and machine learning foundations, working in Python, Kotlin, Java, JavaScript, and SQL.",
    "Brings remote customer support experience across chat, email, and phone, with clear communication, SLA-driven issue resolution, and calm de-escalation of upset customers. Detail-oriented, guideline-driven, and quick to adopt new tools and evaluation rubrics.",
  ],
} as const;

export type Role = {
  title: string;
  company: string;
  place: string;
  dates: string;
  keywords?: string;
  points: string[];
};

export const roles: Role[] = [
  {
    title: "Senior AI Engineer",
    company: "ClickTalent",
    place: "Hopewell Junction, NY (Remote)",
    dates: "Mar 2026 – Present",
    points: [
      "Designed and shipped 4 AI agent features, including an LLM-powered agent that automates multi-step customer workflows through tool calling and MCP integrations, cutting manual handling time by 35%.",
      "Applied prompt engineering to design system instructions and guardrails, and evaluated agent outputs across 200+ edge-case scenarios, raising task success rate from 72% to 91%.",
      "Integrated retrieval-augmented generation (RAG) to ground agent responses in live business data, reducing incorrect or unsupported answers by 40%.",
      "Developed a Python FastAPI REST API that synchronizes mobile app data with MongoDB, serving 50,000+ requests per day at 120 ms average response time.",
      "Optimized PostgreSQL storage and retrieval for 100,000+ real estate listings and user records, keeping query times under 200 ms as data grew.",
      "Delivered a cross-platform React Native app for iOS and Android with property search, authentication, chat, and real-time notifications, increasing user engagement by 25%.",
      "Collaborated with an 8-person cross-functional team in 2-week Agile sprints to gather requirements and run user testing.",
    ],
  },
  {
    title: "Customer Support Specialist",
    company: "TAG USA",
    place: "Hopewell Junction, NY (Remote)",
    dates: "Feb 2025 – Oct 2026",
    keywords: "customer support service",
    points: [
      "Resolved 60+ customer inquiries per day across live chat, email, and phone, sustaining an 85% first-contact resolution rate and meeting 95% of SLA targets.",
      "Handled 250+ tickets per week in a CRM and ticketing system, tagging, prioritizing, and escalating complex technical issues to Tier 2 and engineering teams.",
      "Diagnosed and resolved account, billing, and technical issues, reducing average handle time by 20%.",
      "Maintained a 95% CSAT score through empathetic communication and calm de-escalation.",
      "Identified 10 recurring issues and wrote or updated 30+ knowledge-base articles and response templates, lowering repeat contacts by 15%.",
      "Averaged 96% on QA scorecards while following compliance and data privacy rules.",
    ],
  },
  {
    title: "Full Stack Software Engineer",
    company: "B2 Systems",
    place: "Miami, FL (Hybrid)",
    dates: "Apr 2025 – Mar 2026",
    points: [
      "Engineered the loan system backend with Spring Boot and a Next.js frontend, supporting 2,000+ loan applications per month.",
      "Built 25+ GraphQL APIs for data querying and REST APIs for authentication and authorization.",
      "Modeled the PostgreSQL schema with Prisma and tuned slow queries, cutting average query time by 45%.",
      "Oversaw AWS infrastructure, resource allocation, and deployment strategy, achieving 99.9% uptime and lowering monthly cloud costs by 20%.",
    ],
  },
  {
    title: "Software Development Engineer Intern",
    company: "Amazon Web Services (AWS)",
    place: "New York, NY (On-site)",
    dates: "Jul 2024 – Mar 2025",
    points: [
      "Partnered with game designers, artists, and product managers to implement 15+ RESTful APIs and microservices, improving game application performance by 30%.",
      "Scaled game servers with AWS services, reducing downtime by 40% and supporting 10,000+ concurrent players.",
      "Led a team of 4 developers migrating legacy systems to Node.js and NestJS, reducing production bugs by 30%.",
      "Set up QA processes with automated testing and performance monitoring, raising test coverage to 85%.",
    ],
  },
];

export const education = {
  degree: "B.S. in Software Engineering",
  school: "University at Buffalo (SUNY)",
  place: "Buffalo, NY",
  date: "Jun 2024",
};

export const skills: { group: string; items: string; keywords?: string }[] = [
  { group: "AI and LLM evaluation", items: "AI-generated code evaluation, code quality assessment, technical response evaluation, LLM response evaluation, rubric-based grading, preference ranking for RLHF, supervised fine-tuning (SFT) data creation, prompt analysis, error identification, AI-assisted development" },
  { group: "LLM and agentic AI engineering", items: "Agentic AI architecture, multi-step agent workflows, tool and function calling, Model Context Protocol (MCP), retrieval-augmented generation (RAG), embeddings and vector search, prompt engineering, system-instruction design, guardrails, LLM fine-tuning, generative AI, machine learning, NLP, deep learning (CNN, RNN, GAN, transfer learning), TensorFlow, OpenCV" },
  { group: "Data and content quality", items: "Data annotation and labeling, research and fact-checking, content review, document and information review, quality assurance, writing and editing" },
  { group: "Programming languages", items: "Python, Kotlin, Java, JavaScript, SQL, C#, Swift, PHP, Ruby" },
  { group: "Software engineering", items: "Object-oriented programming, data structures, algorithms, complexity analysis, system design, debugging, Git, CI/CD" },
  { group: "Software architecture", items: "Clean Architecture, MVVM, MVI, SOLID principles, design patterns, modularization" },
  { group: "Android and mobile", items: "Android SDK, Android Jetpack, Jetpack Compose, Compose Multiplatform, Android Architecture Components, Swift (SwiftUI, UIKit, SpriteKit), Flutter, React Native, Xamarin/MAUI", keywords: "ios apps" },
  { group: "Asynchronous programming", items: "Kotlin Coroutines, Flow, StateFlow, SharedFlow, Java concurrency, multithreading" },
  { group: "Web and APIs", items: "React, Next.js, Redux, Nuxt.js, REST APIs, HTTP, JSON, Retrofit, OkHttp, GraphQL, gRPC, Node.js/NestJS, FastAPI, Java/Spring Boot, C#/ASP.NET Core, PHP/Laravel, Ruby on Rails", keywords: "frontend backend" },
  { group: "Databases", items: "SQL, PostgreSQL, MySQL, SQLite, Room, MongoDB, Firebase Firestore, Supabase, SurrealDB, Prisma, data persistence" },
  { group: "Testing and quality", items: "JUnit, MockK, Mockito, unit testing, integration testing, debugging, code review" },
  { group: "Cloud, DevOps and tools", items: "AWS (incl. Lambda), GCP Cloud Run, Azure Functions, GitLab CI, Xcode Cloud, Codemagic, GitHub, Jira, Trello, Asana, Figma, Agile/Scrum, Waterfall", keywords: "google" },
  { group: "Customer service", items: "Omnichannel customer support (live chat, email, phone), ticket triage and escalation, CRM and help desk platforms, technical troubleshooting, de-escalation, SLA and CSAT management, knowledge-base documentation" },
  { group: "Research and communication", items: "Research, legal and professional research, written communication, technical writing, teaching and tutoring, translation, critical thinking, attention to detail, following detailed procedures" },
];

export type Tone = "rose" | "mist" | "sage" | "butter" | "lilac";

export type Work = {
  figure: string;
  caption: string;
  title: string;
  company: string;
  body: string[];
  tools: string;
  tone: Tone;
};

export const work: Work[] = [
  {
    figure: "72% → 91%",
    caption: "Task success, tested on 200+ edge cases",
    title: "An AI agent that finishes the job",
    company: "ClickTalent",
    body: [
      "I designed an agent that carries a customer request through several steps by calling tools and MCP integrations. It was one of four agent features I shipped, and it cut manual handling time by 35%.",
      "Getting it reliable meant writing tighter system instructions and guardrails, then evaluating its output on more than 200 awkward cases. Grounding answers in live business data with RAG reduced incorrect or unsupported ones by 40%.",
    ],
    tools: "LLM agents, MCP, RAG, prompt engineering",
    tone: "rose",
  },
  {
    figure: "120 ms",
    caption: "Average response at 50,000+ requests a day",
    title: "A property app for iOS and Android",
    company: "ClickTalent",
    body: [
      "Search, sign-in, chat and live notifications in one React Native app, which raised engagement by 25%. Behind it, a FastAPI service and 100,000+ listings and user records that still load in under 200 ms.",
    ],
    tools: "React Native, FastAPI, MongoDB, PostgreSQL",
    tone: "mist",
  },
  {
    figure: "99.9%",
    caption: "Uptime",
    title: "A loan system that stays up",
    company: "B2 Systems",
    body: [
      "Spring Boot behind a Next.js front end, handling 2,000+ loan applications a month. I built 25+ GraphQL APIs, cut average query time by 45%, and ran the AWS side for 20% less each month.",
    ],
    tools: "Spring Boot, Next.js, GraphQL, Prisma, AWS",
    tone: "sage",
  },
  {
    figure: "10,000+",
    caption: "Players online at once",
    title: "Game servers with room to grow",
    company: "Amazon Web Services",
    body: [
      "As an intern I scaled game servers and reduced downtime by 40%. I also led four developers moving legacy systems to NestJS, which brought production bugs down by 30%.",
    ],
    tools: "AWS, Node.js, NestJS, automated testing",
    tone: "butter",
  },
  {
    figure: "95%",
    caption: "Customer satisfaction",
    title: "Sixty conversations a day",
    company: "TAG USA",
    body: [
      "Chat, email and phone support, with 85% of issues solved on first contact. I wrote or updated 30+ help articles so that fewer people had to ask twice: repeat contacts fell by 15%.",
    ],
    tools: "CRM, ticket triage, de-escalation, knowledge base",
    tone: "lilac",
  },
];
