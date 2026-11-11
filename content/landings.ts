/**
 * The single source of truth for site copy. The Ride (/) and Dry Land
 * (/dry-land) both render from this file, so copy never lives in components.
 *
 * Facts and metrics come from PLAN.md section 3, verbatim.
 */

export type LandingId =
  | "shore"
  | "boatman"
  | "source"
  | "canal"
  | "water"
  | "lake"
  | "channels"
  | "market"
  | "harbor";

export type Metric = { value: string; label: string };

export type Project = {
  name: string;
  dates: string;
  /** One line for the Ride card. */
  summary: string;
  description: string;
  stack: string[];
  /** Set while a project is unfinished. A project with a status shows no results. */
  status?: string;
  metrics: Metric[];
};

export type SkillGroup = { name: string; skills: string[] };

/** One result in the Broad water net. Every fact comes from the resume bullets. */
export type Catch = Metric & { story: string };

export type Landing = {
  id: LandingId;
  /** The landing name on the Ride. */
  title: string;
  /** The plain heading on Dry Land. */
  dryTitle: string;
  org?: string;
  role?: string;
  location?: string;
  dates?: string;
  /** At most 45 words, for the Ride card (the About note may run to 120). The metrics show the numbers, so the summary leaves them out. */
  summary: string;
  /** Full resume bullets, for Dry Land. Each metric's value appears in one of them. */
  bullets: string[];
  metrics: Metric[];
  /** Feeds Spice market lighting. Names match the market's skill lists. */
  skills: string[];
  scene: string;
  coursework?: string[];
  projects?: Project[];
  skillGroups?: SkillGroup[];
  catch?: Catch[];
};

const heroLine =
  "I build backend systems and AI tooling that make messy data easier to use.";

const shareDescription =
  "Software engineer building APIs, observability, and LLM tooling.";

export const site = {
  name: "Aiden Mathews",
  role: "Software engineer",
  /** Where I have worked and what I am looking for, under the hero line. */
  intro:
    "Interned at Freddie Mac, Juume AI, and Bunchful Enterprise. Open to full-time roles and internships.",
  /** The name in Malayalam, shown in the header on hover and focus. */
  nameMalayalam: "എയ്ഡൻ മാത്യൂസ്",
  url: "https://aidenmathews.vercel.app",
  heroLine,
  shareDescription,
  pageTitle: `Aiden Mathews | ${shareDescription}`,
  dryLandPageTitle: "Dry Land | Aiden Mathews",
  location: "Northern Virginia",
  email: "2023amathews@gmail.com",
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aiden-mathews",
  },
  resume: {
    file: "Aiden_Mathews_resume.pdf",
    href: "/Aiden_Mathews_resume.pdf",
    label: "Download resume (PDF)",
    missingNote: "My resume PDF is not posted yet.",
    missingAction: "Email me for a copy.",
  },
  nav: {
    label: "Site version",
    ride: "Ride",
    dryLand: "Dry Land",
  },
  actions: {
    castOff: "Cast off",
    dryLand: "Dry Land",
    plain: "Read the plain version",
    resume: "Resume (PDF)",
    emailMe: "Email me",
  },
  skipLinks: {
    content: "Skip to content",
    dryLand: "Skip to Dry Land",
    contact: "Skip to contact",
  },
  labels: {
    coursework: "Coursework",
  },
  ride: {
    hint: "Cast off for a guided ride, or scroll or use the arrow keys.",
    routeLabel: "Route map",
    stops: "All stops",
    of: "of",
    next: "Next",
    pause: "Pause motion",
    play: "Play motion",
    tour: {
      play: "Cast off",
      pause: "Pause ride",
      again: "Ride again",
    },
  },
  net: {
    cast: "See the catch",
    empty: "Empty the net",
    label: "The catch",
  },
  spices: {
    hint: "Point at a skill, or tap it, to light its landings on the route map.",
    usedAt: "used at",
  },
  copyEmail: {
    action: "Copy email",
    done: "Email copied.",
    failed: "Copying failed. Select the address:",
  },
  notFound: {
    pageTitle: "Page not found | Aiden Mathews",
    title: "This stretch of river is not on the route.",
    body: "Pick a landing below, or read everything on Dry Land.",
    routeLabel: "Route map",
  },
  log: {
    title: "Log of the voyage",
    body: "Built with Next.js, TypeScript, and Tailwind, with scenes drawn as code-built SVG. Set in Fraunces, Instrument Sans, and IBM Plex Mono. Deployed on Vercel.",
  },
};

const market: SkillGroup[] = [
  {
    name: "Languages",
    skills: [
      "Java",
      "JavaScript",
      "Python",
      "Go",
      "C++",
      "C#",
      "SQL",
      "HTML/CSS",
    ],
  },
  {
    name: "Frameworks",
    skills: [
      "React",
      "Spring Boot",
      "Angular",
      "Node.js",
      "FastAPI",
      "Gin",
      "Tailwind",
    ],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "MongoDB", "ClickHouse", "DuckDB", "Firebase"],
  },
  {
    name: "Cloud and tools",
    skills: [
      "Docker",
      "GCP",
      "AWS",
      "Terraform",
      "MCP",
      "Langfuse",
      "CI/CD",
      "Redis",
      "Git",
      "Vercel",
      "OpenAI API",
      "Agile/Scrum",
    ],
  },
];

/** In ride order, source to sea. */
export const landings: Landing[] = [
  {
    id: "shore",
    title: "Shore",
    dryTitle: site.name,
    location: site.location,
    summary: heroLine,
    bullets: [],
    metrics: [],
    skills: [],
    scene: "shore",
  },
  {
    id: "boatman",
    title: "The boatman",
    dryTitle: "About",
    summary:
      "I am a computer science student at Virginia Tech who loves software development, ethical cybersecurity, and AI. Most of what I build sits behind the screen: APIs, log analytics, and the tooling that makes LLMs useful to the people around them. I look for challenging projects that push my limits, even when they mean late-night coding. My family is from Kerala, which is why this resume is a boat ride down a backwater. If you want to build something great together, let's connect.",
    bullets: [],
    metrics: [],
    skills: [],
    scene: "boatman",
  },
  {
    id: "source",
    title: "The source",
    dryTitle: "Virginia Tech",
    org: "Virginia Tech",
    role: "B.S. in Computer Science",
    location: "Blacksburg",
    summary:
      "My coursework runs from computer systems and algorithms to machine learning and cloud software.",
    bullets: ["GPA 3.72"],
    metrics: [{ value: "3.72", label: "GPA" }],
    skills: [],
    scene: "source",
    coursework: [
      "Computer Systems",
      "Introduction to AI",
      "Machine Learning",
      "Data Structures and Algorithms",
      "Computer Organization",
      "Discrete Mathematics",
      "Cloud Software Development",
      "Probability and Statistics",
    ],
  },
  {
    id: "canal",
    title: "First canal",
    dryTitle: "Bunchful Enterprise",
    org: "Bunchful Enterprise",
    role: "Software Engineering Intern",
    location: "New York",
    dates: "Sep 2024 to Jan 2025",
    summary:
      "I led the Bunchful.news migration from WordPress to React with React Router and Firebase real-time updates.",
    bullets: [
      "Led the migration of Bunchful.news from WordPress to React, implementing React Router and Firebase for real-time updates and improving site load speed by 40%.",
      "Developed responsive UI components with React and CSS, achieving 100% cross-browser and device compatibility and improving mobile page speed scores by 22 points.",
      "Wrote tests with Jest and React Testing Library, reducing regression bugs and raising test coverage to 85%.",
      "Streamlined deployments through Netlify and Vercel, reducing deployment time by 50%.",
      "Used Axios to fetch and display content from Firebase, reducing content load time by 20%.",
    ],
    metrics: [
      { value: "40%", label: "faster site load" },
      { value: "22", label: "points higher mobile page speed score" },
      { value: "85%", label: "test coverage" },
      { value: "100%", label: "cross-browser and device compatibility" },
      { value: "50%", label: "less deployment time" },
      { value: "20%", label: "less content load time" },
    ],
    skills: ["React", "Firebase", "HTML/CSS", "Tailwind", "JavaScript"],
    scene: "canal",
  },
  {
    id: "water",
    title: "Broad water",
    dryTitle: "Juume AI",
    org: "Juume AI",
    role: "Junior Fullstack Engineering Intern",
    location: "Reston",
    dates: "Jun 2025 to Jun 2026",
    summary:
      "I built a Go (Gin) analytics API for gateway usage, token consumption, and performance metrics, and provisioned a Langfuse observability stack on Google Cloud with Terraform.",
    bullets: [
      "Designed and deployed a Go (Gin) analytics REST API in an Agile environment, exposing endpoints for gateway usage, token consumption, and performance metrics, improving observability for internal teams.",
      "Integrated Temporal workflows, DuckDB, Postgres, and GCS for log analytics and PII detection, implementing prepared statements and cron jobs to reduce API latency by 35% and detect 93% of PII.",
      "Provisioned a Langfuse observability stack on Google Cloud with Terraform, integrating private VPC networking, Redis (Cloud Memorystore), Cloud SQL PostgreSQL, ClickHouse for trace and analytics storage, and GCS with lifecycle policies.",
      "Modernized an AI Gateway by refactoring the Go control plane with embedded PostgreSQL and resolving IAM token refresh race conditions, reducing gateway crash incidents by 90% and enabling zero-downtime deployments on Cloud Run.",
      "Automated secure secret management with Google Secret Manager and scoped IAM roles, strengthening compliance.",
    ],
    metrics: [
      { value: "93%", label: "of PII detected" },
      { value: "35%", label: "lower API latency" },
      { value: "90%", label: "fewer gateway crashes" },
    ],
    catch: [
      {
        value: "93%",
        label: "of PII detected",
        story:
          "I integrated Temporal workflows, DuckDB, Postgres, and GCS for log analytics and PII detection. It detects 93% of PII.",
      },
      {
        value: "35%",
        label: "lower API latency",
        story:
          "In the same work, prepared statements and cron jobs brought API latency down 35%.",
      },
      {
        value: "90%",
        label: "fewer gateway crashes",
        story:
          "I refactored the AI Gateway's Go control plane and resolved IAM token refresh race conditions. That meant 90% fewer gateway crashes and zero-downtime deployments on Cloud Run.",
      },
    ],
    skills: [
      "Go",
      "Gin",
      "DuckDB",
      "PostgreSQL",
      "GCP",
      "Langfuse",
      "Terraform",
      "SQL",
      "ClickHouse",
      "Docker",
      "Git",
      "Agile/Scrum",
    ],
    scene: "water",
  },
  {
    id: "lake",
    title: "The lake",
    dryTitle: "Freddie Mac",
    org: "Freddie Mac",
    role: "Software Engineering Intern",
    location: "McLean",
    dates: "May 2026 to Aug 2026",
    summary:
      "I built AI agent skills and a Node.js MCP server that groups customer enhancement requests with LLM-based categorization, plus the Spring Boot backend and Angular chatbot UI around it.",
    bullets: [
      "Architected and built AI agent skills and a Node.js MCP server for semantic grouping of customer enhancement requests using LLM-based categorization, reducing manual triage time by 40% across hundreds of incoming tickets.",
      "Developed a Spring Boot backend with REST APIs for receiving, persisting, and managing customer enhancement requests in MongoDB, supporting a portal used by 50+ internal stakeholders.",
      "Built a chatbot UI in Angular to surface categorized request insights, cutting stakeholder review time per request by 30% through conversational search and filtering.",
      "Validated API endpoints locally with Bruno and verified build readiness through Jenkins CI pipelines before deployment, reducing environment-related deployment failures by 25%.",
    ],
    metrics: [
      { value: "40%", label: "less manual triage time" },
      { value: "30%", label: "less review time per request" },
      { value: "50+", label: "internal stakeholders on the portal" },
      { value: "25%", label: "fewer environment-related deployment failures" },
    ],
    skills: [
      "Node.js",
      "MCP",
      "Java",
      "Spring Boot",
      "MongoDB",
      "Angular",
      "C++",
      "C#",
      "Redis",
      "CI/CD",
    ],
    scene: "lake",
  },
  {
    id: "channels",
    title: "Side channels",
    dryTitle: "Projects",
    summary:
      "Two side projects: an MCP-based harness comparing Jev against Claude, still in progress, and a legal document analyzer.",
    bullets: [],
    metrics: [],
    skills: [
      "React",
      "FastAPI",
      "OpenAI API",
      "Python",
      "MCP",
      "Vercel",
      "AWS",
    ],
    scene: "channels",
    projects: [
      {
        name: "Agentic Decision Evaluation Harness",
        dates: "Sep 2026",
        status: "In progress",
        summary:
          "An evaluation harness comparing TypeSafe's Jev decision model against Claude on infrastructure tool-routing and risk-gating decisions.",
        description:
          "An MCP-based evaluation harness comparing TypeSafe's Jev decision model against Claude on infrastructure tool-routing and risk-gating decisions (Terraform, kubectl) with identical typed output schemas. It measures tool-selection accuracy, hallucination rate, calibration error (Brier score), latency, and cost per decision, and includes a confidence-threshold hybrid that escalates low-confidence Jev outputs to Claude.",
        stack: ["TypeSafe Jev", "Claude API", "Python", "MCP"],
        metrics: [],
      },
      {
        name: "Smart Legal Document Analyzer",
        dates: "Jul 2025",
        summary: "A legal contract analyzer with LLM-based extraction and PDF parsing.",
        description:
          "A legal contract analyzer with LLM-based extraction, PDF parsing, and prompt engineering, on a React frontend with a FastAPI backend (Vercel serverless). It improved user comprehension by 30% and reduced load times by 35%.",
        stack: ["React", "FastAPI", "OpenAI API"],
        metrics: [
          { value: "30%", label: "better user comprehension" },
          { value: "35%", label: "shorter load times" },
        ],
      },
    ],
  },
  {
    id: "market",
    title: "Spice market",
    dryTitle: "Skills",
    summary:
      "The languages, frameworks, databases, and tools from my resume.",
    bullets: [],
    metrics: [],
    skills: [],
    scene: "market",
    skillGroups: market,
  },
  {
    id: "harbor",
    title: "Harbor",
    dryTitle: "Contact",
    summary: "I am open to full-time roles and internships.",
    bullets: [],
    metrics: [],
    skills: [],
    scene: "harbor",
  },
];

/**
 * Dry Land reads like a resume, newest work first. The Ride keeps the river
 * order of `landings`.
 */
const dryLandOrder: LandingId[] = [
  "shore",
  "boatman",
  "lake",
  "water",
  "canal",
  "channels",
  "source",
  "market",
  "harbor",
];

export const dryLandLandings = dryLandOrder.flatMap((id) =>
  landings.filter((landing) => landing.id === id),
);
