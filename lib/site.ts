/**
 * Resolve the canonical site URL without ever throwing.
 *
 * Order: explicit NEXT_PUBLIC_SITE_URL, then Vercel's own system variables,
 * then localhost for local builds. Values that are empty or not parseable as
 * a URL (e.g. the literal placeholder `https://<your-project>.vercel.app`)
 * are skipped, because a bad value used to crash `new URL()` during
 * `metadataBase` collection and fail the whole build.
 */
function resolveSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
  ];
  for (const candidate of candidates) {
    const value = candidate?.trim();
    if (!value) continue;
    const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    try {
      return new URL(withProtocol).origin;
    } catch {
      // Not a usable URL; fall through to the next candidate.
    }
  }
  return "http://localhost:3000";
}

export const site = {
  name: "Sanjay Sivaramakrishnan M",
  shortName: "Sanjay S.",
  initials: "SS",
  role: "AI/ML Engineer",
  tagline: "I build AI systems that leave the notebook.",
  intro:
    "Final-year B.E. AI & ML student in Chennai. I've shipped a self-hosted, OpenAI-compatible LLM serving platform that benchmarks at 51.5 tok/s on a 6 GB laptop GPU, pretrained a GPT-2 from scratch on a single A100, and built agentic and retrieval systems that run end to end. Looking for AI engineering internships and new-grad roles.",
  location: "Chennai, India",
  timezone: "IST · UTC+5:30",
  availability: "Open to AI/ML internships and new-grad roles",
  email: "sanjaysridhar987@gmail.com",
  phone: "+91 93612 78041",
  siteUrl: resolveSiteUrl(),
  github: "https://github.com/sanjaysivaramakrishnan",
  linkedin:
    "https://www.linkedin.com/in/sanjay-sivaramakrishnan-m-b4509a291/",
  huggingface: "https://huggingface.co/SanjaySivaramakrishnan",
  dockerhub: "https://hub.docker.com/r/sanjaydocker832/yourllm",
  resumePath: "/resume.pdf",
} as const;

export const socials = [
  { label: "GitHub", href: site.github, handle: "sanjaysivaramakrishnan" },
  {
    label: "LinkedIn",
    href: site.linkedin,
    handle: "sanjay-sivaramakrishnan-m",
  },
  { label: "Hugging Face", href: site.huggingface, handle: "SanjaySivaramakrishnan" },
  { label: "Docker Hub", href: site.dockerhub, handle: "sanjaydocker832" },
] as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
] as const;

export const proofStats = [
  { value: "51.5", label: "tok/s", note: "LLM serving on a 6 GB GPU" },
  { value: "10B", label: "tokens pretrained", note: "GPT-2 from scratch" },
  { value: "155", label: "tests passing", note: "YourLLM gateway" },
  { value: "2026", label: "AWS Certified", note: "Cloud Practitioner" },
];

export const principles = [
  {
    n: "01",
    title: "Ship the deploy path, not just the model",
    body: "A notebook that scores well is a hypothesis. A container with a health check, an API contract, and a rollback story is a system. Most of my work lives in the second category.",
  },
  {
    n: "02",
    title: "Measure before claiming",
    body: "Every project here states what it does and what it has not measured yet. Numbers are earned with a harness, not rounded up in a README.",
  },
  {
    n: "03",
    title: "The interface is part of the product",
    body: "Whether it's an OpenAI-compatible endpoint or a guard's alert clip, the shape of the output decides whether anyone adopts the model.",
  },
];

export const skills = [
  {
    tier: "Production",
    note: "Shipped in a public repo and I'd defend the code in an interview.",
    items: [
      "Python",
      "PyTorch",
      "FastAPI",
      "Pydantic",
      "Docker",
      "vLLM",
      "OpenCV",
      "scikit-learn",
      "REST APIs",
      "Git / GitHub",
    ],
  },
  {
    tier: "Working",
    note: "Built with it end to end, still learning the edges.",
    items: [
      "LangGraph",
      "Google Gemini",
      "ChromaDB",
      "Hugging Face Transformers",
      "Streaming (SSE)",
      "NumPy / Pandas",
      "SQLite",
      "AWS fundamentals",
      "Linux",
    ],
  },
  {
    tier: "Learning",
    note: "Actively studying. Not on the resume as a strength yet.",
    items: [
      "Terraform",
      "CI/CD (Jenkins)",
      "RAGAS evaluation",
      "Neo4j",
      "Azure / GCP",
      "Java / Maven",
      "Agent orchestration patterns",
    ],
  },
];

export const timeline = [
  {
    year: "2026",
    title: "Machine Learning Intern",
    org: "Computational Intelligence Research Foundation",
    body: "Built an end-to-end classification pipeline for bank term-deposit subscription prediction — cleaning, feature engineering, model comparison, and validation.",
  },
  {
    year: "2026",
    title: "YourLLM + NexusBank AI",
    org: "Independent",
    body: "Released an OpenAI-compatible LLM serving platform as a Docker image, and a LangGraph multi-agent banking system with 13 tools.",
  },
  {
    year: "2026",
    title: "AWS Certified Cloud Practitioner",
    org: "Amazon Web Services",
    body: "Cloud fundamentals: core services, billing, and the shared responsibility model.",
  },
  {
    year: "2025",
    title: "GPT-2 from scratch + CureSight",
    org: "Independent",
    body: "Implemented and pretrained a 124M GPT-2 on 10B tokens, and built a symptom-based diagnosis application.",
  },
  {
    year: "2023–2027",
    title: "B.E. Artificial Intelligence & Machine Learning",
    org: "Saveetha Engineering College, Chennai",
    body: "CGPA 8.0. Coursework in ML, deep learning, computer vision, and NLP.",
  },
];

export const certifications = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "Sep 2026" },
  {
    name: "Computer Vision for Industrial Inspection",
    issuer: "NVIDIA",
    date: "Dec 2025",
  },
  { name: "Deep Learning Specialization", issuer: "Coursera", date: "" },
];