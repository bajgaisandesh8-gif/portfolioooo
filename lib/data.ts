// Single source of truth for portfolio content. Keep claims factual and links verified.
export const profile = {
  name: "Sandesh Bajgai",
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
  { k: "Security mindset", t: "Cybersecurity is the direction I keep returning to. I am learning how systems behave, where weaknesses come from, and how to think defensively." },
  { k: "Networks first", t: "I enjoy understanding how devices, services and networks connect — from addressing and routing concepts to the infrastructure behind everyday connectivity." },
  { k: "Build to understand", t: "I learn by making things: web applications, security-awareness simulations, networking labs and practical software projects." },
  { k: "Linux and labs", t: "Kali Linux, VMware and isolated lab environments give me a place to practise technical concepts responsibly." },
  { k: "Local AI experiments", t: "I experiment with Ollama and local models to understand how AI can support coding, research and automation." },
  { k: "Keep shipping", t: "The goal is not to collect tools. It is to turn what I learn into useful, working projects and explain the decisions behind them." },
];
export const skills = [
  { group: "Networking", items: ["TCP/IP fundamentals", "IPv4 addressing", "Subnetting", "DNS", "DHCP", "Wireshark", "VMware networking"] },
  { group: "Cybersecurity", items: ["Kali Linux", "Ethical hacking fundamentals", "Security testing", "Phishing awareness", "Linux fundamentals", "Lab-based practice"] },
  { group: "Development", items: ["Python", "JavaScript", "HTML", "CSS", "SQL", "Git", "Next.js", "React"] },
  { group: "Tools & AI", items: ["Linux", "VMware Workstation", "Supabase", "Ollama", "Open WebUI", "Docker", "AI automation"] },
];
export type Project = {
  title: string; kind: string; desc: string; tech: string[]; accent: string;
  art: "hotel" | "phish" | "net" | "ai" | "audit";
  details: string; stage: string; contribution?: string; github?: string; live?: string;
  /** Real event/project photos, 16:9, stored in public/images. Shown on the featured card. */
  photos?: { src: string; alt: string; caption: string }[];
};
export const projects: Project[] = [
  { title: "RADIX AI", kind: "AI-powered hospital management system", stage: "Hackathon project · Live", accent: "#67e8f9", art: "ai", desc: "A hospital management system with an AI-assisted X-ray workflow: uploaded images are analyzed to produce a preliminary report, which a doctor reviews and confirms. Our team presented it at my first hackathon and secured 3rd place.", tech: [], details: "RADIX AI combines hospital management with an AI-assisted X-ray reporting workflow. An uploaded X-ray is analyzed by the AI to produce a preliminary report; a doctor then reviews the result and confirms or corrects it. The doctor remains responsible for the final clinical decision. Our team presented RADIX AI at my first hackathon and secured 3rd place. The live deployment is available to explore.", live: "https://radix-ai.vercel.app/",
    photos: [
      { src: "/images/radix-ai/hackathon-team.jpg", alt: "The RADIX AI team holding their third-place trophies at SOS Hackathon 2026", caption: "The team after results" },
      { src: "/images/radix-ai/hackathon-stage.jpg", alt: "The RADIX AI team receiving the third-place trophy on stage at SOS Hackathon 2026", caption: "Receiving 3rd place on stage" },
    ] },
  { title: "SANDESH HOSPITALITY", kind: "Full-stack product", stage: "In development", accent: "#f4b860", art: "hotel", desc: "A hospitality operations platform designed around structured workflows, roles and financial controls.", tech: ["Next.js", "React", "Supabase", "PostgreSQL"], details: "A planning-led product with documented foundations for operations, permissions, financial approvals and folio workflows. The focus is on getting the data model and business rules right before expanding implementation.", contribution: "Product planning, system design and implementation.", github: "https://github.com/bajgaisandesh8-gif/SANDESH-HOSPITALITY" },
  { title: "INSTAAWARE / SOCIALSHIELD", kind: "Security awareness", stage: "Educational demo", accent: "#f472b6", art: "phish", desc: "A social-media-inspired phishing-awareness simulation built to teach people how suspicious flows can look.", tech: ["Python", "Flask", "SQLite", "JavaScript"], details: "An educational simulation, not a real social network. It is designed around anonymous interaction events and does not collect or store real passwords.", contribution: "Project design and implementation." },
  { title: "NET-LAB", kind: "Interactive networking lab", stage: "In development · deployment verification", accent: "#38d9e6", art: "net", desc: "An interactive networking learning platform with visual topologies, OSI packet journeys, troubleshooting tools, protocol lessons and guided practical labs.", tech: ["React", "TypeScript", "Vite", "Express", "Supabase", "Google GenAI"], details: "NET-LAB is an interactive networking education platform designed to make core networking concepts easier to explore through visual network building, OSI packet journeys, fault diagnosis, calculators, protocol learning and guided labs. The landing-page visual refresh has been merged, and a Vercel runtime repair has also been merged. The deployment is still failing its Vercel check, so a public demo link will be added only after the live site passes verification.", github: "https://github.com/bajgaisandesh8-gif/NETWORKHUB" },
  { title: "RADIX AUDIT", kind: "Security testing", stage: "Project work", accent: "#a78bfa", art: "audit", desc: "A security-audit project exploring structured checks, findings and clear technical reporting.", tech: ["Security testing", "Documentation", "Web"], details: "The emphasis is on methodical testing within an authorised scope, recording observations clearly and communicating findings responsibly." },
  { title: "LOCAL AI EXPERIMENTS", kind: "AI & automation", stage: "Ongoing experiments", accent: "#60a5fa", art: "ai", desc: "Experiments with local language models, Ollama and automation workflows on personal hardware.", tech: ["Ollama", "Python", "Docker", "Open WebUI"], details: "Exploring local model capabilities and practical developer workflows while balancing model quality, hardware limits and privacy." },
];
export const achievements: { when: string; title: string; note: string; photo?: { src: string; alt: string } }[] = [
  { when: "2026", title: "3rd place · First hackathon", note: "Placed third in my first hackathon with RADIX AI, an AI-assisted hospital management system.",
    photo: { src: "/images/radix-ai/hackathon-stage.jpg", alt: "Receiving the third-place trophy on stage at SOS Hackathon 2026" } },
  { when: "", title: "1st place · Skill Hunt", note: "Won first place in the Skill Hunt competition." },
];
export const journey = [
  { title: "Computer Science at Kasturi College", note: "Studying Grade 12 Science with Computer Science in Itahari, Nepal." },
  { title: "Learning the foundations", note: "Building understanding of programming, operating systems and computer networks." },
  { title: "Hands-on Linux and networking labs", note: "Using Kali Linux and VMware to practise technical concepts in controlled environments." },
  { title: "Skill Hunt · 1st place", note: "A first competition win and an early milestone in learning by doing." },
  { title: "First hackathon · 3rd place", note: "A third-place finish in my first hackathon in 2026." },
  { title: "Building real projects", note: "Working across hospitality software, security awareness, networking education and local AI." },
  { title: "Next direction", note: "Keep strengthening cybersecurity, networking and software engineering fundamentals through practical work." },
];
export const capabilityNodes = [
  { id: "networking", label: "NETWORKING", sub: "TCP/IP · Infrastructure", detail: "Understanding how devices and services communicate: addressing, DNS, DHCP, Wi-Fi and network troubleshooting.", color: "#67e8f9" },
  { id: "security", label: "CYBERSECURITY", sub: "Linux · Security basics", detail: "Learning security fundamentals and responsible testing through controlled labs and awareness projects.", color: "#a78bfa" },
  { id: "development", label: "DEVELOPMENT", sub: "Web · Backend · Data", detail: "Building interfaces and application logic with JavaScript, Python, React, Next.js and SQL.", color: "#8b5cf6" },
  { id: "projects", label: "PROJECTS", sub: "Build · Test · Document", detail: "Turning ideas into working software and documenting what is implemented, planned or still being learned.", color: "#38bdf8" },
  { id: "ai", label: "LOCAL AI", sub: "Ollama · Automation", detail: "Experimenting with local models and practical automation workflows while respecting hardware constraints.", color: "#67e8f9" },
  { id: "learning", label: "LEARNING", sub: "Grade 12 · Self-study", detail: "Combining formal Computer Science study with self-directed practice and project-based learning.", color: "#c4b5fd" },
];
