/**
 * Single source of truth for all profile content.
 * Every piece of data below is sourced from the user's GitHub (Wader444)
 * and LinkedIn (cherish64) profiles on 2026-11-30.
 */

export const PROFILE = {
  name: "Cherish Yepuru",
  firstName: "Cherish",
  location: "Hyderabad, India",
  role: "AI & Data Engineering Student",
  headline: "Global Top 49 — AgentX Hackathon 2026",
  college: "Vardhaman College of Engineering",
  collegeYears: "2024 — Present",
  bio: "I'm trying to nail a good internship and willing to build my own brand",
  github: "https://github.com/Wader444",
  linkedin: "https://www.linkedin.com/in/cherish64/",
  // PLACEHOLDER — must be replaced with the real email before launch.
  email: "hello@cherishyepuru.dev",
};

export const STATS = [
  { value: 49, prefix: "Top ", suffix: "", label: "Global rank, AgentX Hackathon 2026" },
  { value: 8, prefix: "", suffix: "", label: "Certifications — Neo4j graph stack + Azure" },
  { value: 4, prefix: "", suffix: "+", label: "Hackathons fought in 6 months" },
  { value: 103, prefix: "", suffix: "", label: "Contributions in the last year" },
];

export const HACKATHONS = [
  {
    name: "AgentX Hackathon 2026",
    result: "Global Top 49",
    detail: "Built Cartpilot — an AI agent — with the team at Hack4Hack. The finish that put us on the map.",
    year: "Nov 2026",
  },
  {
    name: "Adobe University Hackathon 2026",
    result: "Round 1 cleared",
    detail: "Cleared the online MCQ coding assessment (Unstop) among university teams nationwide.",
    year: "Aug 2026",
  },
  {
    name: "Bharatiya Antariksh Hackathon 2026",
    result: "Participant",
    detail: "India's space-tech hackathon — worked on problems at the intersection of data and space.",
    year: "2026",
  },
  {
    name: "Vydnedam Hackathon",
    result: "Team Codinjas",
    detail: "A 36-hour build sprint — shipped a working product with Team Codinjas.",
    year: "36 hrs",
  },
  {
    name: "IQOO Hackathon",
    result: "Participant",
    detail: "Python-based build, collaborated on the IQOO challenge repo.",
    year: "2026",
  },
];

export const CERTS = [
  { title: "Using Neo4j with Python", issuer: "Neo4j", date: "Nov 2026" },
  { title: "AgentX Hackathon 2026 — Participation", issuer: "Hack4Hack", date: "Nov 2026" },
  { title: "Importing Data Fundamentals", issuer: "Neo4j", date: "Sep 2026" },
  { title: "Azure Data Fundamentals (DP-900)", issuer: "Microsoft", date: "Sep 2026" },
  { title: "Adobe University Hackathon — Round 1", issuer: "Unstop", date: "Aug 2026" },
  { title: "Graph Data Modeling Fundamentals", issuer: "Neo4j", date: "Aug 2026" },
  { title: "Cypher Fundamentals", issuer: "Neo4j", date: "Jul 2026" },
  { title: "Neo4j Fundamentals", issuer: "Neo4j", date: "Jun 2026" },
];

export const PROJECTS = [
  {
    index: "01",
    title: "Cartpilot",
    tagline: "AI agent · AgentX Hackathon",
    description:
      "An AI agent built for AgentX Hackathon 2026 — finished Global Top 49 worldwide. Shopping-guidance agent that plans, reasons and assists through a conversational interface.",
    tags: ["Python", "AI Agents", "LLM", "Hackathon"],
    link: "https://github.com/Wader444/Cartpilot",
    featured: true,
    badge: "Global Top 49",
  },
  {
    index: "02",
    title: "Ecotrack",
    tagline: "AI environmental intelligence platform",
    description:
      "AI-powered environmental monitoring that fuses geo-tagged citizen reports, satellite anomaly detection and intelligent risk assessment to identify and visualize pollution hotspots.",
    tags: ["JavaScript", "AI/ML", "Geo Data", "Satellite"],
    link: "https://github.com/Wader444/Ecotrack",
    featured: true,
    badge: "AI Platform",
  },
  {
    index: "03",
    title: "Web Shooter Glove",
    tagline: "Spider-Man gesture-controlled wearable",
    description:
      "A wearable glove that fires web animations on a screen when you flick your wrist — ESP32 + MPU6050 motion sensor over Wi-Fi, rendered in real time with Processing.",
    tags: ["ESP32", "MPU6050", "Wi-Fi", "Processing"],
    link: "https://www.linkedin.com/in/cherish64/",
    featured: false,
    badge: "Hardware",
  },
  {
    index: "04",
    title: "Contest-Agent",
    tagline: "Automated contest tracking agent",
    description:
      "Python agent built around competitive programming contests — tracking, fetching and acting on contest data automatically.",
    tags: ["Python", "Automation", "Agents"],
    link: "https://github.com/Wader444/Contest-Agent",
    featured: false,
    badge: null,
  },
  {
    index: "05",
    title: "Subsentry",
    tagline: "Subscription sentinel",
    description:
      "Newest repo — a Python service that watches subscriptions so nothing renews unnoticed. Built in November 2026.",
    tags: ["Python", "Backend"],
    link: "https://github.com/Wader444",
    featured: false,
    badge: "New",
  },
  {
    index: "06",
    title: "Hackathon Builds",
    tagline: "Vydnedam × IQOO",
    description:
      "Two 36-hour war rooms with Team Codinjas and the IQOO challenge — rapid prototyping under pressure, shipped on deadline.",
    tags: ["Python", "Teamwork", "Prototyping"],
    link: "https://github.com/Wader444/Vydnedam_Hackathon",
    featured: false,
    badge: null,
  },
];

export const SKILL_GROUPS = [
  {
    label: "Graph & Data",
    skills: ["Neo4j", "Cypher", "Graph Data Modeling", "Database Design", "Data Engineering"],
    weight: "core",
  },
  {
    label: "Languages & Core CS",
    skills: ["Python", "JavaScript", "Data Structures", "Algorithms", "Graph Algorithms", "LeetCode"],
    weight: "core",
  },
  {
    label: "AI & Agents",
    skills: ["AI/ML", "AI Agents", "LLM Apps", "Prompt Engineering"],
    weight: "mid",
  },
  {
    label: "Cloud & Backend",
    skills: ["Azure Data Fundamentals", "Backend Development", "APIs", "Cloud Computing"],
    weight: "mid",
  },
  {
    label: "Hardware & Embedded",
    skills: ["ESP32", "MPU6050", "Wi-Fi Protocols", "Processing"],
    weight: "edge",
  },
];

export const JOURNEY = [
  {
    date: "2024",
    title: "Vardhaman College of Engineering",
    detail: "Started engineering — and started building. B.Tech, 2024 — present.",
  },
  {
    date: "Jun 2026",
    title: "First graph database certification",
    detail: "Neo4j Fundamentals — opened the door to the graph data world.",
  },
  {
    date: "Jul — Aug 2026",
    title: "Cypher & Graph Data Modeling",
    detail: "Two more Neo4j certifications back-to-back. Cleared Adobe University Hackathon Round 1 the same month.",
  },
  {
    date: "Sep 2026",
    title: "Microsoft Azure Data Fundamentals",
    detail: "Cloud foundation certified, plus Importing Data Fundamentals with Neo4j.",
  },
  {
    date: "Nov 2026",
    title: "AgentX Hackathon — Global Top 49",
    detail: "Cartpilot places in the top 49 worldwide. Using Neo4j with Python certification lands the same month.",
  },
  {
    date: "Now",
    title: "Building in public",
    detail: "Shipping Subsentry, grinding LeetCode graph problems, and looking for the internship where all of this compounds.",
  },
];

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Track Record", href: "#record" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];
