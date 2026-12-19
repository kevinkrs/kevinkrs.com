// All site content lives here. Edit this file to update the page.

export const profile = {
  name: 'Kevin Kraus',
  role: 'Software Engineer',
  focus: 'Product & Tech',
  pitch: 'I turn ideas into working software and help teams scale it, with AI built in properly.',
  location: 'Hamburg',
  email: 'hello@kevinkrs.com',
  linkedin: 'https://www.linkedin.com/in/kraus-kevin/',
  github: 'https://github.com/kevinkrs',
  agency: 'https://agency-of-one.dev',
};

export const intro = [
  "I'm a software engineer specialising in architecture and AI engineering, with over five years in the field. I turned a love for building things into my job. From rough idea to prototype to a product people use, I've been through that cycle many times, and starting something new still excites me.",
  "My path into AI started during my undergrad in Karlsruhe and took me through Seoul to Hamburg. Along the way I built deep expertise in machine learning, and for the last two years I've focused on agentic AI systems built on LLMs. With AI writing more and more of the code, software architecture matters more than ever. That's where I put most of my thinking: how a system is shaped, how it scales and how it stays maintainable.",
];

export const services = [
  {
    title: 'Full-Stack Software Development',
    years: '3+ years',
    text: 'From rough idea to a product people actually use, end to end. Like PLANIT//PRIMA, a data protection platform, and HIVESOUND, a voice assistant now serving 1,000+ beekeepers.',
  },
  {
    title: 'GenAI & Agentic Engineering',
    years: '2+ years',
    text: 'AI in production, not in a demo. I trained ML models on real-world data at UKE and HIVESOUND, and shipped agentic pipelines to production at HIVESOUND and BCG Platinion. And I set up coding harnesses like Claude Code with agentic orchestration, so AI writes code your team can trust.',
  },
  {
    title: 'Cloud, DevOps & Infrastructure',
    years: '1+ years',
    text: 'Getting it running and keeping it running. HIVESOUND runs on GCP, and I built on Azure at BCG Platinion and Celver.',
  },
];

// Only organisation, position, optional location, one-line note, tech stack and link are shown.
// `logo` is a path under public/, shown before the name.
export type Row = { org: string; title: string; location?: string; note?: string; stack?: string[]; url?: string; logo?: string };

export const experience: Row[] = [
  {
    org: 'BCG Platinion', title: 'AI Architect', location: 'Hamburg',
    note: 'Replaced a manual, document-heavy development process in a regulated MedTech setting with enterprise-level agentic pipelines that write, review and test code, speeding up the whole SDLC.',
    stack: ['Python', 'Azure'],
  },
  {
    org: 'HIVESOUND GmbH', title: 'Co-Founder & AI Engineer', location: 'Hamburg', url: 'https://hivesound.ai',
    note: 'Co-founded HIVESOUND and built its AI backbone, now used by 1,000+ beekeepers. Beekeepers need to document their hives hands-free, gloves on and bees around, so I built a LangGraph voice assistant that turns spoken notes into structured records. Added an in-app chat with a hybrid-retrieval RAG service and more tools served via MCP, helped build the Flutter app and created the whole UI and corporate identity. It all started with experiments in hive audio analysis for autoencoder-based anomaly detection.',
    stack: ['TypeScript', 'Python', 'LlamaIndex', 'MCP', 'LangGraph', 'PyTorch', 'Flutter', 'GCP'],
  },
  {
    org: 'UKE', title: 'Scientific Research Assistant', location: 'Hamburg',
    note: 'Applied NLP research in clinical informatics. First author of a peer-reviewed paper on how clinicians interact with software.',
    stack: ['Python', 'PyTorch'],
  },
  {
    org: 'PLANIT//PRIMA', title: 'Freelance Full-Stack Developer', location: 'Hamburg', url: 'https://www.planitprima.com/de/',
    note: 'Co-developed a data protection platform, from prototype to product.',
    stack: ['Vue.js', 'Python'],
  },
  {
    org: 'Celver AG', title: 'Working Student, Data Engineering', location: 'Hamburg',
    note: 'Data pipelines and customer onboarding for a data analytics platform.',
    stack: ['Databricks', 'PySpark', 'Spark SQL', 'Azure'],
  },
];

export const projects: Row[] = [
  {
    org: 'Equip', title: 'Claude Code plugin', url: 'https://github.com/kevinkrs/equip', logo: '/logos/equip.svg',
    note: "Proposes and runs the right agent setup for each ticket. A typo doesn't need a design review, and a billing migration shouldn't ship without one: a fixed ruleset picks which model works, whether someone clarifies first, and who reviews.",
    stack: ['TypeScript', 'Claude Code', 'OpenTelemetry'],
  },
  {
    org: 'Spoken', title: 'Voice notes app', url: 'https://github.com/kevinkrs/spoken', logo: '/logos/spoken.svg',
    note: 'Speak a thought, get a structured note: a todo list, meeting notes or a journal entry, via the LLM you choose, on Supabase or Convex.',
    stack: ['React', 'Supabase or Convex', 'Gemini / OpenAI / Claude / Ollama'],
  },
];

export const awards: Row[] = [
  { org: 'Hamburg Innovation Awards', title: 'Winner, IDEA category, with HIVESOUND', location: '2024' },
  { org: 'Gründungspreis Digitale Innovationen', title: 'with HIVESOUND', location: 'October 2024' },
  { org: 'EXIST Gründerstipendium', title: 'Founder scholarship, Federal Ministry for Economic Affairs' },
  { org: 'InnoFounder', title: 'Founder scholarship, IFB Innovationsstarter Hamburg' },
  { org: 'AI Ideation', title: 'Scholarship, with HIVESOUND' },
];

export const certifications: Row[] = [
  { org: 'Claude Certified Architect – Foundations', title: 'Anthropic' },
  { org: 'AI Fluency Ladder: AI Enterprise Builder', title: 'Boston Consulting Group', location: '2026' },
  { org: 'AI Fluency Ladder: AI Multiplier', title: 'Boston Consulting Group', location: '2026' },
  { org: 'Azure Data Fundamentals', title: 'Microsoft', location: '2022' },
];

export const sideQuests: { name: string; note: string; icon: 'crab' | 'shield' }[] = [
  { name: 'Rust', note: 'Learning systems programming, the memory-safe way', icon: 'crab' },
  { name: 'Cybersecurity', note: 'How systems get attacked, and how to build them so they hold', icon: 'shield' },
];

// The tools I build with right now. Bump setupUpdated when you change the list.
export const setupUpdated = 'November 2026';
export const setup: { name: string; note?: string }[] = [
  { name: 'Claude Code', note: 'Trimmed down, with most of its default context switched off' },
  { name: "Matt Pocock's skills · HumanLayer skills", note: 'Repeatable workflows for planning, TDD and review' },
  { name: 'Caveman · Ponytail', note: 'Fewer tokens, smaller diffs' },
  { name: 'Claude Mem', note: 'Memory across sessions (experimental)' },
  { name: 'Herdr' },
  { name: 'Ghostty', note: 'Terminal' },
  { name: 'OrbStack', note: 'Containers' },
  { name: 'Apple Notes · Apple Reminders', note: 'Keeping track of stuff' },
];

export const education: Row[] = [
  {
    org: 'University of Hamburg', title: 'M.Sc. Information Systems', location: 'Hamburg' },
  { org: 'Yonsei University', title: 'M.Sc. Computer Science (Exchange)', location: 'Seoul' },
  { org: 'Karlsruhe Institute of Technology', title: 'B.Sc. Industrial Engineering', location: 'Karlsruhe' },
];
