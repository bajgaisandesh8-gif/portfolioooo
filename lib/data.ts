// Single source of truth for portfolio content. Keep claims factual and links verified.
//
// Anything Sandesh has not confirmed yet goes in a `pending` list (or is left undefined).
// Pending items are listed on local dev and Vercel preview deployments only (see SHOW_PENDING
// in next.config.mjs) so they can be reviewed — they are never rendered on the live site.

export type Photo = { src: string; alt: string; caption: string };

export const profile = {
  name: "Sandesh Bajgai",
  headline: "Computer Science student heading into cybersecurity. I build software and networking labs to see how systems work up close.",
  bio: "So far that means a phishing-awareness demo, a networking lab, and a hospital system my team took to 3rd place at my first hackathon. Each project here says whether it works yet or is still in progress.",
  location: "Itahari, Nepal",
  email: "bajgaisandesh8@gmail.com",
  links: {
    github: "https://github.com/bajgaisandesh8-gif",
    linkedin: "https://www.linkedin.com/in/sandesh-bajgai-4644523b2/",
    instagram: "https://www.instagram.com/sanndeshheyy___/",
    x: "",
  } as Record<string, string>,
  education: "Grade 12 · Science (Computer Science)",
  college: "Kasturi College",
};

export const story = [
  { k: "Security mindset", t: "Cybersecurity is the direction I keep coming back to. Right now that means learning how systems behave and where their weak spots come from." },
  { k: "Networks first", t: "I like knowing how things connect: IP addressing, routing, and the switches and cables behind everyday Wi-Fi." },
  { k: "Build to understand", t: "Reading only gets me so far. A concept clicks once I've built something with it, even something small." },
  { k: "Linux and labs", t: "I practise on Kali Linux inside VMware, on isolated networks, so nothing I test touches a real system." },
  { k: "Local AI experiments", t: "I run language models locally with Ollama to find out where AI helps with coding and research, and where it gets in the way." },
  { k: "Keep shipping", t: "I'd rather finish one useful project and explain the decisions behind it than list ten tools I've only installed." },
];

/* ------------------------------------------------------------------ Projects */

export type StatusTone = "award" | "live" | "active" | "neutral";
export type Project = {
  /** Anchor id: the card is reachable at #project-<id>. */
  id: string;
  title: string;
  category: string;
  status: { label: string; tone: StatusTone };
  summary: string;
  highlights: string[];
  tech: string[];
  role?: string;
  result?: string;
  github?: string;
  live?: string;
  /** Real photos, 16:9, stored in public/images. */
  photos?: Photo[];
  featured?: boolean;
  pending?: string[];
};

export const projects: Project[] = [
  {
    id: "radix-ai",
    title: "RADIX AI",
    category: "AI-assisted hospital management system",
    status: { label: "3rd place · Hackathon", tone: "award" },
    summary: "A hospital management system with an AI-assisted X-ray workflow. The AI drafts a preliminary report from an uploaded X-ray; a doctor reviews it, then confirms or corrects it.",
    highlights: [
      "Hospital management plus an X-ray reporting workflow.",
      "Flow: X-ray upload → AI-generated preliminary report → doctor review and confirmation.",
      "The AI report is a draft for clinical review, not an independent diagnosis. The doctor makes the final decision.",
      "Built as a team and presented at my first hackathon, where it placed 3rd.",
    ],
    tech: [],
    result: "3rd place, SOS Hackathon 2026",
    live: "https://radix-ai.vercel.app/",
    featured: true,
    photos: [
      { src: "/images/radix-ai/hackathon-team.jpg", alt: "The RADIX AI team holding their third-place trophies at SOS Hackathon 2026", caption: "The team after results" },
      { src: "/images/radix-ai/hackathon-stage.jpg", alt: "The RADIX AI team receiving the third-place trophy on stage at SOS Hackathon 2026", caption: "Receiving 3rd place on stage" },
    ],
    pending: [
      "Technology stack",
      "Your role in the team",
      "Confirm the event name \"SOS Hackathon 2026\" and the date",
      "GitHub repository, if it can be public",
    ],
  },
  {
    id: "skill-hunt",
    title: "SKILL HUNT",
    category: "Website development competition · Kasturi College",
    status: { label: "1st place", tone: "award" },
    summary: "A website development competition held under Kasturi College's KITC Skill Hunt programme, where I won first place and a certificate of achievement.",
    highlights: [
      "Category: website development.",
      "Result: 1st place, with a certificate of achievement.",
    ],
    tech: [],
    result: "1st place, KITC Skill Hunt",
    featured: true,
    photos: [
      { src: "/images/skill-hunt/skill-hunt-team.jpg", alt: "Skill Hunt first-place winners standing in front of the Kasturi College KITC Skill Hunt website development banner", caption: "Winners at the KITC Skill Hunt" },
      { src: "/images/skill-hunt/skill-hunt-certificate.jpg", alt: "Skill Hunt winners holding a certificate of achievement", caption: "Certificate of achievement" },
    ],
    pending: [
      "What you built for the competition",
      "Technologies used",
      "Solo or team entry, and your contribution",
      "Event date",
      "Confirm the event name \"KITC Skill Hunt\" and the website development category",
      "GitHub or live link, if one exists",
    ],
  },
  {
    id: "tanksathi",
    title: "TANKSATHI",
    category: "Local water-tank & septic-tank service marketplace",
    status: { label: "Live frontend · In development", tone: "active" },
    summary: "A Nepal-focused marketplace concept connecting households with water-tank cleaning and septic-tank maintenance providers. The public frontend is deployed on GitHub Pages, with Supabase planned for authentication and data workflows.",
    highlights: [
      "Service discovery and booking-oriented customer experience.",
      "Provider and admin workflows are part of the product scope and still require end-to-end verification.",
      "React 19, Vite and Tailwind CSS frontend; Express backend scaffold; Supabase PostgreSQL/Auth integration.",
      "GitHub Actions production build and backend syntax checks pass.",
      "Payment is demo-only; no live eSewa transaction processing is implemented.",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Supabase", "PostgreSQL", "GitHub Actions"],
    github: "https://github.com/bajgaisandesh8-gif/TANKSATHI",
    live: "https://bajgaisandesh8-gif.github.io/TANKSATHI",
    featured: true,
  },
  {
    id: "netlab",
    title: "NET-LAB",
    category: "Interactive networking lab",
    status: { label: "In development", tone: "active" },
    summary: "An interactive networking learning platform with visual topologies, OSI packet journeys, troubleshooting tools, protocol lessons and guided practical labs.",
    highlights: [
      "Topology builder: hosts, routers, switches, firewalls, VLANs, addressing and links.",
      "Packet journey: simulated forwarding and OSI encapsulation.",
      "Diagnostics: injected faults with evidence-based troubleshooting suggestions.",
      "Engineering tools: IPv4 subnetting, VLSM, IP analysis, bandwidth and PoE planning.",
      "Security modules are conceptual and run on made-up lab data. Nothing scans or attacks real networks.",
      "A public demo link will be added once the deployment passes verification.",
    ],
    tech: ["React", "TypeScript", "Vite", "Express", "Supabase", "Google GenAI"],
    github: "https://github.com/bajgaisandesh8-gif/NETWORKHUB",
    pending: [
      "Tech list check: the NETWORKHUB README also lists Tailwind CSS, Motion and Three.js, and does not mention Google GenAI",
      "Demo link once the Vercel deployment passes",
    ],
  },
  {
    id: "socialshield",
    title: "INSTAAWARE / SOCIALSHIELD",
    category: "Phishing-awareness simulation",
    status: { label: "Educational demo", tone: "neutral" },
    summary: "An educational simulation that shows how phishing flows can look inside a social-media-style interface, in a controlled setting. It is not a real social network.",
    highlights: [
      "Made to show people what a suspicious flow looks like before they run into a real one.",
      "Records anonymous interaction events only. It does not collect or store real passwords.",
      "Flask backend, SQLite database and a JavaScript frontend.",
    ],
    tech: ["Python", "Flask", "SQLite", "JavaScript"],
    role: "Project design and implementation.",
    pending: ["GitHub repository link", "Screenshots", "Demo link, if it can be hosted safely"],
  },
  {
    id: "hospitality",
    title: "SANDESH HOSPITALITY",
    category: "Hotel management platform",
    status: { label: "Planning & scaffold", tone: "neutral" },
    summary: "A planned multi-tenant hotel management platform for organisations running one or more properties, designed Nepal-first. Today it is a documented V1 product and architecture baseline plus a Next.js scaffold.",
    highlights: [
      "Done: V1 product and architecture baseline, domain rules, and a Next.js + TypeScript scaffold.",
      "Planned for V1: tenant and identity foundation, property and room setup, reservations and front desk.",
      "Planned safeguards: authorisation on the server and in PostgreSQL row-level security; reservations and finance protected with constraints and transactions.",
      "Not implemented yet: reservations, front desk, finance, payments and automation.",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    role: "Product planning, system design and implementation.",
    github: "https://github.com/bajgaisandesh8-gif/SANDESH-HOSPITALITY",
  },
  {
    id: "radix-audit",
    title: "RADIX AUDIT",
    category: "Security testing",
    status: { label: "Project work", tone: "neutral" },
    summary: "A security-audit project exploring structured checks, findings and clear technical reporting.",
    highlights: [
      "Methodical testing within an authorised scope.",
      "Recording observations clearly and communicating findings responsibly.",
    ],
    tech: [],
    pending: [
      "What RADIX AUDIT actually is and which features are implemented (the current text is generic)",
      "What was audited and with whose permission",
      "Repository, tech stack, screenshots and demo link, if any",
    ],
  },
  {
    id: "local-ai",
    title: "LOCAL AI EXPERIMENTS",
    category: "AI & automation",
    status: { label: "Experiments", tone: "neutral" },
    summary: "Running language models on my own hardware to see where AI helps with coding, research and automation, and where it falls short.",
    highlights: [
      "Local models with Ollama, using Open WebUI as the chat interface.",
      "Docker for repeatable setups; Python for small scripts.",
      "Balancing model quality against hardware limits and privacy.",
      "These are experiments for learning. None of them are production apps.",
    ],
    tech: ["Ollama", "Open WebUI", "Docker", "Python"],
    pending: ["The specific experiments: models tried, what each tested, what you learned", "Hardware used", "Scripts or repositories to link"],
  },
];

/* ---------------------------------------------------------------- Experience */

export type Experience = {
  id: string;
  org: string;
  kind: string;
  duration: string;
  role?: string;
  department?: string;
  dates?: string;
  responsibilities: string[];
  skills: string[];
  photos: Photo[];
  pending: string[];
};

export const experience: Experience[] = [
  {
    id: "soaltee",
    org: "Soaltee",
    kind: "Internship",
    duration: "Six months",
    // Leave undefined until confirmed. Never fill these in from assumptions.
    role: undefined,
    department: undefined,
    dates: undefined,
    responsibilities: [],
    skills: [],
    photos: [],
    pending: [
      "Position / designation",
      "Department or working area",
      "Start and end dates",
      "Responsibilities and daily tasks",
      "Skills and practical experience gained",
      "Photos, certificate or letter (optional)",
    ],
  },
];

export const achievements: {
  id: string; place: string; event: string; detail: string; when?: string; projectId: string;
  photo: { src: string; alt: string }; pending?: string[];
}[] = [
  {
    id: "skill-hunt", place: "1st place", event: "KITC Skill Hunt", detail: "Website development · Kasturi College",
    projectId: "skill-hunt", pending: ["Event date"],
    photo: { src: "/images/skill-hunt/skill-hunt-certificate.jpg", alt: "Skill Hunt winners holding a certificate of achievement" },
  },
  {
    id: "hackathon", place: "3rd place", event: "SOS Hackathon 2026", detail: "First hackathon · RADIX AI", when: "2026",
    projectId: "radix-ai",
    photo: { src: "/images/radix-ai/hackathon-stage.jpg", alt: "Receiving the third-place trophy on stage at SOS Hackathon 2026" },
  },
];

/* ------------------------------------------------------------------- Journey */

export const journey: { title: string; note: string; when?: string }[] = [
  { title: "Computer Science at Kasturi College", note: "Grade 12 Science with Computer Science in Itahari, Nepal." },
  { title: "Programming, systems and networking basics", note: "Learning to program, plus the basics of operating systems and computer networks." },
  { title: "Hands-on Linux and networking labs", note: "Kali Linux and VMware host-only networks for practising in isolated, controlled environments." },
  { title: "1st place · KITC Skill Hunt", note: "My first competition win, in website development at Kasturi College." },
  { title: "3rd place · SOS Hackathon 2026", note: "My first hackathon. Our team built and presented RADIX AI, an AI-assisted hospital management system.", when: "2026" },
  { title: "Six-month internship at Soaltee", note: "Six months of practical experience at Soaltee." },
  { title: "Building real projects", note: "NET-LAB, SocialShield, SANDESH HOSPITALITY planning and local AI experiments." },
  { title: "Next", note: "Going deeper into security and networking, and writing better software along the way." },
];
export const journeyPending = ["Dates for each milestone", "Confirm the order, especially where the Soaltee internship sits"];

/* -------------------------------------------------------------------- Skills */

export type SkillLevel = "used" | "lab" | "learning" | "exploring";
export const skillLevels: Record<SkillLevel, string> = {
  used: "Used in projects",
  lab: "Practised in labs",
  learning: "Learning",
  exploring: "Experimenting",
};

// Levels come from evidence shown elsewhere on this site (projects, field notes). No percentages.
export const skills: { group: string; items: { name: string; level: SkillLevel; note: string }[] }[] = [
  { group: "Networking", items: [
    { name: "IPv4 addressing & subnetting", level: "used", note: "Subnetting and VLSM tools in NET-LAB." },
    { name: "TCP/IP & OSI model", level: "learning", note: "Modelled in NET-LAB's packet journey." },
    { name: "DNS & DHCP", level: "learning", note: "How hosts get addresses and resolve names." },
    { name: "VMware virtual networking", level: "lab", note: "Host-only network between Windows and Kali." },
    { name: "Wireshark", level: "learning", note: "Guided packet-analysis exercises." },
    { name: "Network hardware", level: "learning", note: "Access points, switches, fibre and racks." },
  ] },
  { group: "Cybersecurity", items: [
    { name: "Kali Linux", level: "lab", note: "Used inside isolated VMware labs." },
    { name: "Linux fundamentals", level: "lab", note: "Command-line work for labs and services." },
    { name: "Phishing awareness", level: "used", note: "Built the SocialShield simulation." },
    { name: "Web security (OWASP)", level: "learning", note: "Common web risks and defensive practice." },
    { name: "Burp Suite", level: "learning", note: "Inspecting requests in authorised practice." },
    { name: "Scoped testing & reporting", level: "learning", note: "Permission first, evidence, clear findings." },
  ] },
  { group: "Development", items: [
    { name: "Python & Flask", level: "used", note: "SocialShield backend; small scripts." },
    { name: "JavaScript & TypeScript", level: "used", note: "SocialShield, NET-LAB, Hospitality scaffold." },
    { name: "React & Next.js", level: "used", note: "NET-LAB (React), Hospitality (Next.js)." },
    { name: "Express", level: "used", note: "NET-LAB's API server." },
    { name: "SQL (SQLite, PostgreSQL)", level: "used", note: "SQLite in SocialShield; Postgres via Supabase." },
    { name: "Git & GitHub", level: "used", note: "Branches and pull requests across projects." },
  ] },
  { group: "Tools & AI", items: [
    { name: "Supabase", level: "used", note: "Auth/Postgres in NET-LAB; this site's contact form." },
    { name: "Vercel", level: "used", note: "Hosting this portfolio and RADIX AI." },
    { name: "VMware Workstation", level: "lab", note: "Isolated lab machines and networks." },
    { name: "Ollama & Open WebUI", level: "exploring", note: "Running local language models." },
    { name: "Docker", level: "exploring", note: "Repeatable local AI setups." },
  ] },
];
export const skillsPending = ["Confirm each skill level. They are inferred from the projects and notes on this site"];

/* ------------------------------------------------------------ Capability map */

export const capabilityNodes = [
  { id: "networking", label: "NETWORKING", sub: "TCP/IP · Infrastructure", detail: "Understanding how devices and services communicate: addressing, DNS, DHCP, Wi-Fi and network troubleshooting." },
  { id: "security", label: "CYBERSECURITY", sub: "Linux · Security basics", detail: "Learning security fundamentals and responsible testing through controlled labs and awareness projects." },
  { id: "development", label: "DEVELOPMENT", sub: "Web · Backend · Data", detail: "Building interfaces and application logic with JavaScript, Python, React, Next.js and SQL." },
  { id: "projects", label: "PROJECTS", sub: "Build · Test · Document", detail: "Turning ideas into working software, and being clear about which parts are done and which are still planned." },
  { id: "ai", label: "LOCAL AI", sub: "Ollama · Automation", detail: "Trying local models and small automation workflows within what my hardware can run." },
  { id: "learning", label: "LEARNING", sub: "Grade 12 · Self-study", detail: "Grade 12 Computer Science at college, plus self-study and projects outside it." },
];
