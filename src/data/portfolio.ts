export const profile = {
  name: "Wasif Saeed",
  role: "AI & Software Developer",
  location: "Toronto",
  intro:
    "Building intelligent software systems, automation tools, and AI-powered products that solve real-world problems.",
  email: "wsaeed@torontomu.ca",
};

// The hero cycles through these once ("I build ___"), then settles on the first.
export const heroBuilds = ["AI agents", "Go microservices", "ML models", "language models", "developer tools"] as const;

export const marqueeItems = [
  "AI Engineering",
  "RAG & Agents",
  "Go + Python Backends",
  "Machine Learning",
  "LLM Evaluation",
  "Full-Stack Apps",
  "Research",
] as const;

export const links = {
  github: "https://github.com/Wasif0410",
  linkedin: "https://www.linkedin.com/in/wasif-saeed-077169203/",
  x: "https://x.com/wasifsaeed04",
  instagram: "https://www.instagram.com/wasif.s_/",
  resume: "/WasifSaeed_Resume.pdf",
};

export const navSections = [
  { id: "top", label: "Home", number: "00" },
  { id: "about", label: "About", number: "01" },
  { id: "experience", label: "Experience", number: "02" },
  { id: "works", label: "Projects", number: "03" },
  { id: "writing", label: "Writing", number: "04" },
  { id: "skills", label: "Skills", number: "05" },
  { id: "education", label: "Education", number: "06" },
] as const;

export const aboutContent = {
  paragraphs: [
    "I'm a 5th-year Computer Science student at Toronto Metropolitan University. I'm currently a Software Engineering Co-op at Achievers, building Go and Python backend services, and an Undergraduate Researcher at TMU, training a small language model for collaborative programming.",
    "Right now, I'm focused on experimenting with AI and using it to create meaningful things: tools, systems, and products that are useful beyond the demo.",
  ],
  interestsNote: "What I gravitate toward outside the day-to-day grind.",
  highlights: [
    { label: "Based in", value: "Toronto, Canada", icon: "location" as const },
    { label: "Studying", value: "5th-year CS @ TMU", icon: "school" as const },
    { label: "Current role", value: "SWE Co-op @ Achievers", icon: "briefcase" as const },
    { label: "Research", value: "Small language models @ TMU", icon: "flask" as const },
  ],
  interests: [
    { label: "Traveling", icon: "travel" as const },
    { label: "Gym", icon: "gym" as const },
    { label: "Basketball", icon: "basketball" as const },
    { label: "Table Tennis", icon: "tableTennis" as const },
    { label: "Pokemon", icon: "pokemon" as const },
    { label: "Planting", icon: "planting" as const },
    { label: "Photography", icon: "photography" as const },
    { label: "Videography", icon: "videography" as const },
    { label: "Editing", icon: "editing" as const },
  ],
};

export type AboutHighlight = (typeof aboutContent.highlights)[number];
export type AboutInterest = (typeof aboutContent.interests)[number];

export type WritingLink = {
  label: string;
  href: string;
  icon: "github" | "medium";
};

export type WritingEntry = {
  titleLead: string;
  titleRest: string;
  date: string;
  excerpt: string;
  tags: string[];
  href?: string;
  links?: WritingLink[];
};

export const writingEntries: WritingEntry[] = [
  {
    titleLead: "Where AI Agents",
    titleRest: " Break",
    date: "2026",
    excerpt:
      "An independent study testing a frontier agent (Gemini 3.5 Flash) on five realistic SaaS revenue-ops tasks — where it passed just 2 of 15 trials, nailing ~95% of each job before breaking on the final 5% that actually matters.",
    tags: ["AI Agents", "Agent Benchmarking", "RevOps"],
    links: [
      { label: "GitHub", href: "https://github.com/Wasif0410/Where-AI-Agents-Break", icon: "github" },
      {
        label: "Medium",
        href: "https://medium.com/@wasifsaeed0410/where-ai-agents-break-0337a7507a7e",
        icon: "medium",
      },
    ],
  },
  {
    titleLead: "Frontier Coding Agents",
    titleRest: ": 3D Front-End Test",
    date: "2026",
    excerpt:
      "We tested Claude Fable 5, Opus 4.8, ChatGPT 5.5, and Composer 2.5 on the same 3D front-end brief — comparing layout fidelity, component structure, polish, and how each agent handled real shipping constraints.",
    tags: ["LLM Benchmark", "Front-End", "Model Comparison"],
  },
  {
    titleLead: "ChatGPT in Academia",
    titleRest: ": 2022 - 2026",
    date: "2022 - 2026",
    excerpt:
      "A look at how perspectives on ChatGPT in academia have changed from its release to now: from uncertainty around cheating and policy to a more practical conversation about learning, research, productivity, and responsible AI use.",
    tags: ["AI in Education", "ChatGPT", "Academic Research"],
  },
];

export const experiences = [
  {
    year: "Sep 2026 - Present",
    company: "Achievers",
    logo: "/company-logos/achievers.png",
    role: "Software Engineering Co-op",
    description:
      "Building Go and Python backend microservices with gRPC APIs and event-driven Pub/Sub workflows, alongside React microfrontends containerized and deployed on GCP.",
    bullets: [
      "Go & Python microservices",
      "gRPC APIs & Pub/Sub events",
      "React microfrontends",
      "Docker & Kubernetes on GCP",
    ],
  },
  {
    year: "Aug 2026 - Present",
    company: "Toronto Metropolitan University",
    logo: "/company-logos/toronto-metropolitan-university.png",
    role: "Undergraduate Researcher",
    description:
      "Building and fine-tuning a custom 150M-parameter small language model for collaborative programming dialogue, and designing an AI evaluation pipeline for collaboration-state analysis.",
    bullets: [
      "150M-param SLM training",
      "Fine-tuning & evaluation",
      "Collaboration-state analysis",
      "Benchmarking vs frontier LLMs",
    ],
  },
  {
    year: "Jan - Sep 2026",
    company: "Dayforce",
    logo: "/company-logos/dayforce.png",
    role: "Product & AI Developer Intern",
    description:
      "Working on GenAI evaluation, RAG/MCP agent workflows, multilingual LLM testing, product usage analytics, and AI feature experimentation.",
    bullets: [
      "GenAI evaluation frameworks",
      "RAG & MCP agent systems",
      "Intent modelling & classification",
      "Product usage analytics",
    ],
  },
  {
    year: "2025",
    company: "IQonsulting",
    logo: "/company-logos/iqonsulting_incorporated_logo.jpg",
    role: "Applied AI Developer Intern",
    description:
      "Built healthcare-focused AI automation prototypes for Healthlytics.ai using LLMs, text-to-speech, speech tools, and computer vision workflows.",
    bullets: [
      "Healthcare AI automation",
      "LLM & NLP retrieval design",
      "Speech & computer vision pipelines",
      "Full-stack AI application development",
    ],
  },
  {
    year: "2024",
    company: "Saige",
    logo: "/company-logos/realsaige_logo.jpg",
    role: "Software Developer Intern (ML/AI)",
    description:
      "Developed AI-powered backend features and agent workflows using LangChain, vector databases, and full-stack tooling.",
    bullets: [
      "LangChain agent workflows",
      "Vector search & embeddings",
      "Semantic retrieval systems",
      "Scalable data pipelines",
    ],
  },
  {
    year: "2024",
    company: "RCMP",
    logo: "/company-logos/royal-canadian-mounted-police-logo.jpg",
    role: "Junior Programmer Analyst",
    description:
      "Improved internal software systems, automated workflows, and optimized database-backed applications.",
    bullets: [
      "Enterprise web interface design",
      "Database query optimization",
      "Workflow automation systems",
      "Business intelligence reporting",
    ],
  },
];

export type Tone = "sun" | "tomato" | "sky" | "mint" | "bubble";

export const projectCategories = [
  { id: "ai-ml", label: "AI / ML" },
  { id: "claude-skills", label: "Claude Skills" },
  { id: "apps", label: "Apps" },
  { id: "data-science", label: "Data Science" },
  { id: "full-stack", label: "Full Stack" },
] as const;

export type ProjectCategoryId = (typeof projectCategories)[number]["id"];

export type Project = {
  title: string;
  description: string;
  tools: string[];
  image: string;
  imageAlt: string;
  // How a screenshot or figure sits in the card's 5:3 window (default: cover, centred).
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  github?: string;
  live?: string;
  category: ProjectCategoryId;
  tone: Tone;
  status?: "in-progress";
};

// Order matters: the first project leads the grid.
export const projects: Project[] = [
  {
    title: "Visualize-anything",
    description:
      "A Claude Code skill that turns a GitHub repo, a code folder or any topic into an interactive, step-by-step isometric tour: how the app works, what is broken down to the file and line, and what it needs for production, with a ready-to-paste fix prompt on every finding.",
    tools: ["Claude Code", "TypeScript", "SVG"],
    image: "/projects/visualize-anything.webp",
    imageAlt: "Visualize-anything lesson screen showing an isometric tour of an app's screens, server, modules and database",
    imagePosition: "top",
    github: "https://github.com/Wasif0410/Visualize-anything",
    live: "https://visualize-anything-app.vercel.app",
    category: "claude-skills",
    tone: "sun",
  },
  {
    title: "Trajectory",
    description:
      "A desktop environment for my daily learning log. Every day's notes are filed into Professional, Personal and Cool Facts, and the site renders them as a windowed OS you can browse, drag around and stack.",
    tools: ["TypeScript", "MDX"],
    image: "/projects/trajectory.webp",
    imageAlt: "Trajectory's dark desktop with icons for What I Learned, Daily Log, Roadmap, About and Read Me",
    imagePosition: "left center",
    github: "https://github.com/Wasif0410/Trajectory",
    category: "apps",
    tone: "tomato",
  },
  {
    title: "German-English Transformer",
    description:
      "My take on German-to-English translation with a Transformer built in PyTorch and trained on Multi30k — from tokenizing sentences and building vocabularies to evaluating translations and plotting what each attention head is looking at.",
    tools: ["Python", "PyTorch", "Jupyter"],
    image: "/projects/transformer-attention.webp",
    imageAlt: "Attention heatmaps from eight Transformer heads aligning a German sentence with its English translation",
    imageFit: "contain",
    github: "https://github.com/Wasif0410/german-english-transformer",
    category: "ai-ml",
    tone: "mint",
  },
  {
    title: "Korean Food Recognition App",
    description:
      "Built while studying in Korea — a fully offline desktop app where you photograph a dish and instantly see which of 10 Korean foods it is, trained with PyTorch on custom-augmented images so inference stays under 200ms without WiFi.",
    tools: ["Python", "PyTorch", "C++", "OpenCV", "Pandas", "Tkinter"],
    image: "/projects/korean-food.webp",
    imageAlt: "The model's predictions on ten example photos of Korean dishes, each labelled with its confidence",
    github: "https://github.com/Wasif0410/korean-food-vision",
    category: "ai-ml",
    tone: "bubble",
  },
  {
    title: "Medical RAG Engine",
    description:
      "A textbook search engine for medical PDFs — chapters are auto-detected, split into chunks, embedded with sentence transformers, and indexed in FAISS so you can semantically search across multiple nursing and emergency medicine books in seconds, with every result citing its textbook, chapter and PDF page.",
    tools: ["Python", "FAISS", "Sentence Transformers", "SQLite", "FastAPI", "PyMuPDF"],
    image: "/projects/medical-rag-agent.svg",
    imageAlt: "Toon-sketch SVG preview of the Medical RAG Engine textbook search interface",
    github: "https://github.com/Wasif0410/medical-rag-engine",
    category: "ai-ml",
    tone: "sky",
  },
  {
    title: "Character One-Shot Classification",
    description:
      "The idea: recognize a handwritten character from a single example, not thousands of labels — ink strokes are compared as pixel maps using Modified Hausdorff Distance to find the closest match in a small reference set.",
    tools: ["Python", "NumPy", "SciPy", "MATLAB", "PIL"],
    image: "/projects/character-matches.webp",
    imageAlt: "Handwritten test characters beside their closest match and the expected match",
    imagePosition: "top",
    github: "https://github.com/Wasif0410/one-shot-character-recognition",
    category: "ai-ml",
    tone: "sky",
  },
  {
    title: "Job Application Skills",
    description:
      "Claude Code skills for job hunting: paste a posting, type /apply, and get a tailored one-page resume, a cover letter in your own voice, copy-paste form answers, a zip ready to upload and a row in your application tracker. Your details stay in your own local folder.",
    tools: ["Claude Code", "LaTeX"],
    image: "/projects/job-application-skills.svg",
    imageAlt: "Sketch of the /apply command producing a resume, cover letter, form answers and a tracker row",
    github: "https://github.com/Wasif0410/job-application-skills",
    category: "claude-skills",
    tone: "sun",
  },
  {
    title: "larp-readme",
    description:
      "A Claude Code skill for README front pages people actually read: a logo, honest badges, screenshots and plain-English sections shaped to the project, then every link, image and claim checked.",
    tools: ["Claude Code", "JavaScript"],
    image: "/projects/larp-readme.svg",
    imageAlt: "Sketch of a polished README with a logo, badges, a screenshot, install steps and checked links",
    github: "https://github.com/Wasif0410/larp-readme",
    category: "claude-skills",
    tone: "mint",
  },
  {
    title: "ChatGPT in Academia: A Data Study",
    description:
      "Asked a simple question with messy real-world stakes: are students actually using ChatGPT for learning, or just worried about cheating? Ran a structured survey, cleaned responses in Pandas, and charted adoption, usefulness, and integrity concerns in Jupyter to map where AI belongs in the classroom.",
    tools: ["Python", "Pandas", "Matplotlib", "Jupyter"],
    image: "/projects/chatgpt-academia.svg",
    imageAlt: "Toon-sketch SVG preview of the ChatGPT in Academia survey research paper",
    github: "https://github.com/Wasif0410/AI-SurveyData",
    category: "data-science",
    tone: "tomato",
  },
  {
    title: "Smart Full Stack Gym Manager",
    description:
      "A gym runs on trust and timing — this full-stack app gives members a secure login, live dashboards for membership and attendance, and gives admins SQL-backed analytics across 1,000+ accounts so front-desk chaos becomes one source of truth.",
    tools: ["Python", "JavaScript", "TypeScript", "React", "MySQL", "HTML", "CSS"],
    image: "/projects/gym-manager.svg",
    imageAlt: "Preview of the Smart Full Stack Gym Manager dashboard",
    github: "https://github.com/Wasif0410/Full-Stack-Gym-App",
    category: "full-stack",
    tone: "bubble",
  },
  {
    title: "MiniSpotify",
    description:
      "A Java music store and MP3 player — browse the catalog, download songs, build playlists, and search by title, artist, or genre from a text-based interface that feels like a real streaming app.",
    tools: ["Java"],
    image: "/projects/minispotify.svg",
    imageAlt: "Toon-sketch SVG preview of the MiniSpotify library dashboard",
    github: "https://github.com/Wasif0410/Music-Store-Manager",
    category: "data-science",
    tone: "sky",
  },
  {
    title: "Monelyth",
    description:
      "Private, offline personal finance: import your bank statements, see where your money goes, and ask questions about it with an AI model that runs entirely on your computer. Nothing leaves your machine.",
    tools: ["Tauri", "Rust", "React", "TypeScript", "Python", "FastAPI", "SQLite"],
    image: "/projects/monelyth.svg",
    imageAlt: "Sketch of Monelyth showing spending by category, imported statements and a local AI question box",
    github: "https://github.com/Wasif0410/Monelyth",
    category: "apps",
    tone: "sun",
    status: "in-progress",
  },
  {
    title: "My Daily Standup",
    description:
      "A local-first desktop planner that reads long-term goals from your Obsidian vault, runs a short private voice standup, and turns them into monthly commitments, weekly milestones and daily actions kept on screen as sticky notes.",
    tools: ["Rust", "Tauri", "React", "TypeScript", "SQLite"],
    image: "/projects/my-daily-standup.svg",
    imageAlt: "Sketch of My Daily Standup with month, week and today columns and a voice standup button",
    github: "https://github.com/Wasif0410/My-Daily-Standup",
    category: "apps",
    tone: "mint",
    status: "in-progress",
  },
];

export const projectNotebooks = [
  {
    id: "ai-ml",
    label: "AI / ML",
    projects: [
      {
        title: "Medical RAG Agent",
        description:
          "A textbook search engine for medical PDFs — chapters are auto-detected, split into chunks, embedded with sentence transformers, and indexed in FAISS so you can semantically search across multiple nursing and emergency medicine books in seconds.",
        tools: ["Python", "LangChain", "FAISS", "Sentence Transformers", "PyPDF2"],
        image: "/projects/medical-rag-agent.svg",
        imageAlt: "Toon-sketch SVG preview of the Medical RAG Agent textbook search interface",
        github: "https://github.com/Wasif0410/Medical-RAG-Agent",
      },
      {
        title: "Korean Food Recognition App",
        description:
          "Built while studying in Korea — a fully offline desktop app where you photograph a dish and instantly see which of 10 Korean foods it is, trained with PyTorch on custom-augmented images so inference stays under 200ms without WiFi.",
        tools: ["Python", "PyTorch", "OpenCV", "Pandas", "Tkinter"],
        image: "/projects/korean-food.svg",
        imageAlt: "Preview of the Korean Food Recognition app interface",
      },
      {
        title: "Character One-Shot Classification",
        description:
          "The idea: recognize a handwritten character from a single example, not thousands of labels — ink strokes are compared as pixel maps using Modified Hausdorff Distance to find the closest match in a small reference set.",
        tools: ["Python", "NumPy", "SciPy", "MATLAB", "PIL"],
        image: "/projects/character-classifier.svg",
        imageAlt: "Preview of the character one-shot classification workflow",
      },
    ],
  },
  {
    id: "data-science",
    label: "Data Science",
    projects: [
      {
        title: "ChatGPT in Academia: A Data Study",
        description:
          "Asked a simple question with messy real-world stakes: are students actually using ChatGPT for learning, or just worried about cheating? Ran a structured survey, cleaned responses in Pandas, and charted adoption, usefulness, and integrity concerns in Jupyter to map where AI belongs in the classroom.",
        tools: ["Python", "Pandas", "Matplotlib", "Jupyter"],
        image: "/projects/chatgpt-academia.svg",
        imageAlt: "Toon-sketch SVG preview of the ChatGPT in Academia survey research paper",
        github: "https://github.com/Wasif0410/AI-SurveyData",
      },
      {
        title: "MiniSpotify",
        description:
          "A Java music store and MP3 player — browse the catalog, download songs, build playlists, and search by title, artist, or genre from a text-based interface that feels like a real streaming app.",
        tools: ["Java"],
        image: "/projects/minispotify.svg",
        imageAlt: "Toon-sketch SVG preview of the MiniSpotify library dashboard",
        github: "https://github.com/Wasif0410/Music-Store-Manager",
      },
    ],
  },
  {
    id: "full-stack",
    label: "Full Stack",
    projects: [
      {
        title: "Smart Full Stack Gym Manager",
        description:
          "A gym runs on trust and timing — this full-stack app gives members a secure login, live dashboards for membership and attendance, and gives admins SQL-backed analytics across 1,000+ accounts so front-desk chaos becomes one source of truth.",
        tools: ["Python", "JavaScript", "TypeScript", "React", "MySQL", "HTML", "CSS"],
        image: "/projects/gym-manager.svg",
        imageAlt: "Preview of the Smart Full Stack Gym Manager dashboard",
        github: "https://github.com/Wasif0410/FULL-STACK-GYM-APPLICATION",
      },
    ],
  },
];

export const skillGroups = [
  {
    title: "Programming Languages",
    skills: [
      "Python",
      "Java",
      "JavaScript",
      "TypeScript",
      "HTML/CSS",
      "JSON",
      "SQL",
      "NoSQL",
      "C",
      "C++",
      "C#",
      "PHP",
      "Ruby",
      "Rust",
      "Bash",
      "Perl",
      "Elixir",
      "Haskell",
      "Lisp",
      "ASP",
      "Smalltalk",
    ],
  },
  {
    title: "AI, Automation & Data",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Pandas",
      "OpenCV",
      "LangChain",
      "RAG",
      "LLMs",
      "BERTopic",
      "Databricks",
      "OpenAI",
      "ChatGPT",
      "n8n",
      "Make",
    ],
  },
  {
    title: "Tools & Frameworks",
    skills: [
      "Git/GitHub",
      "React",
      "Node.js",
      "Docker",
      "AWS",
      "GCP",
      "Linux",
      ".NET",
      "Selenium",
      "MATLAB",
      "SVG",
    ],
  },
];

export const educationEntries = [
  {
    school: "Toronto Metropolitan University",
    country: "Canada",
    degree: "Bachelor of Science in Computer Science, Co-op",
    yearRange: "2022 – 2027",
    highlights: ["CGPA: 3.87 / 4.33", "Dean's List"],
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Discrete Math & Structures",
      "Probability & Statistics",
      "Linear Algebra",
      "Unix / C / C++",
      "Web Systems Development",
      "Database Systems",
    ],
  },
  {
    school: "Chung-Ang University",
    country: "South Korea",
    degree: "Exchange semester focused on artificial intelligence and machine learning",
    yearRange: "2024 – 2025",
    highlights: ["Perfect course completion — all credits earned"],
    coursework: [
      "Artificial Intelligence",
      "Machine Learning",
      "Image Processing",
      "Database Systems",
      "Korean Language",
    ],
  },
];

// Countries Wasif has travelled to; the About stat shows how many.
export const countriesTraveled = [
  "Pakistan",
  "South Korea",
  "Hong Kong",
  "China",
  "Japan",
  "Saudi Arabia",
  "USA",
  "Canada",
  "Mexico",
];
