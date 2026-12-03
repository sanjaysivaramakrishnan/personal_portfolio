import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${site.name} — AI/ML engineer.`,
};

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-2 border-b border-neutral-300 pb-1 font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-neutral-500">
      {children}
    </h2>
  );
}

function Role({
  title,
  org,
  meta,
  children,
}: {
  title: string;
  org?: string;
  meta?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-2.5 last:mb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <p className="text-[0.8125rem] font-semibold text-neutral-900">
          {title}
          {org ? <span className="font-normal text-neutral-600"> — {org}</span> : null}
        </p>
        {meta ? (
          <span className="font-mono text-[0.625rem] uppercase tracking-[0.08em] text-neutral-500">
            {meta}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-1 space-y-1">
      {items.map((item) => (
        <li key={item} className="flex gap-1.5 text-[0.75rem] leading-[1.45] text-neutral-700">
          <span className="mt-[0.42rem] h-[3px] w-[3px] shrink-0 rounded-full bg-neutral-400" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ResumePage() {
  return (
    <div className="pb-16">
      <div className="shell no-print flex flex-wrap items-end justify-between gap-6 pt-14">
        <div>
          <div className="flex items-center gap-3">
            <span className="label">Résumé</span>
            <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
            <span className="label">Two pages · Updated Nov 2026</span>
          </div>
          <h1 className="mt-4 font-display text-[clamp(1.9rem,4vw,2.75rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
            The short version.
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={site.resumePath} target="_blank" rel="noopener noreferrer" className="btn btn-primary h-10">
            Download PDF
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 3v7M5 7.5 8 10.5l3-3M3.5 13h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href={`mailto:${site.email}`} className="btn btn-ghost h-10">
            Email me
          </a>
        </div>
      </div>

      <div className="shell mt-10">
        <div className="mx-auto max-w-[820px] bg-white px-8 py-9 text-neutral-900 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.55)] print:max-w-none print:px-0 print:py-0 print:shadow-none sm:px-11 sm:py-11">
          {/* header */}
          <header className="border-b-2 border-neutral-900 pb-3">
            <h1 className="font-sans text-[1.65rem] font-semibold leading-none tracking-[-0.02em] text-neutral-900">
              {site.name}
            </h1>
            <p className="mt-1.5 text-[0.8125rem] text-neutral-600">
              AI / Machine Learning Engineer
            </p>
            <p className="mt-2 font-mono text-[0.625rem] leading-relaxed text-neutral-600">
              Chennai, Tamil Nadu, India · {site.email} · {site.phone}
              <br />
              github.com/sanjaysivaramakrishnan · linkedin.com/in/sanjay-sivaramakrishnan-m
            </p>
          </header>

          {/* summary */}
          <section className="mt-4">
            <SectionTitle>Summary</SectionTitle>
            <p className="text-[0.75rem] leading-[1.5] text-neutral-700">
              Final-year B.E. Artificial Intelligence and Machine Learning student with
              hands-on experience building ML models, generative AI and LLM applications,
              AI agents, and intelligent automation workflows. Strong Python foundation
              with scikit-learn, NumPy, Pandas, and Matplotlib, plus PyTorch, FastAPI,
              vLLM, LangGraph, and Docker. Seeking an AI/ML engineering internship where I
              can own a system from evaluation harness to deployment.
            </p>
          </section>

          {/* education */}
          <section className="mt-4">
            <SectionTitle>Education</SectionTitle>
            <Role
              title="Saveetha Engineering College"
              org="Chennai"
              meta="2023–2027"
            >
              <p className="text-[0.75rem] text-neutral-700">
                B.E. Artificial Intelligence and Machine Learning · CGPA 8.0
              </p>
            </Role>
          </section>

          {/* experience */}
          <section className="mt-4">
            <SectionTitle>Experience</SectionTitle>
            <Role
              title="Machine Learning Intern"
              org="Computational Intelligence Research Foundation"
              meta="2026"
            >
              <Bullets
                items={[
                  "Developed a predictive classification model in Python to forecast bank term-deposit subscriptions, supporting targeted customer outreach.",
                  "Built the end-to-end modelling workflow: cleaning and preprocessing with Pandas and NumPy, feature engineering, and training and validation with scikit-learn.",
                  "Compared multiple classification algorithms on appropriate metrics and used Matplotlib to visualise distributions and model performance when selecting the most reliable model.",
                ]}
              />
            </Role>
          </section>

          {/* projects */}
          <section className="mt-4">
            <SectionTitle>Projects</SectionTitle>

            <Role
              title="YourLLM"
              org="Python, FastAPI, vLLM, Docker, CUDA"
              meta="2026"
            >
              <Bullets
                items={[
                  "Built a Dockerized self-hosted LLM inference platform that deploys open-weight models on the user's own NVIDIA GPU hardware; verified at 51.5 tok/s and 101.5 ms average TTFT on a 6 GB RTX 3050 laptop GPU.",
                  "Implemented an OpenAI-compatible gateway with chat completions, model discovery, and SSE streaming, plus a normalizer that repairs malformed tool-call chunks from vLLM before they reach the client.",
                  "Wrote a 155-test suite and two operator CLIs — bench for TTFT and throughput, doctor for six self-diagnostic checks — covering auth, streaming, and tool-call compatibility.",
                  "Added supervised vLLM lifecycle management, HTTP 429 concurrency backpressure, SHA-256 key hashing, and GPU pre-flight validation; published under MIT on GitHub and Docker Hub.",
                ]}
              />
            </Role>

            <Role
              title="GPT-2 From Scratch"
              org="PyTorch, Flash Attention, DDP, BF16"
              meta="2025"
            >
              <Bullets
                items={[
                  "Implemented the full GPT-2 (124M) transformer from first principles and pretrained it on 10B FineWeb-Edu tokens in ~8.5 hours on a single A100.",
                  "Built a training stack with DDP, bf16 autocast, gradient accumulation to a 524K-token batch, torch.compile, cosine LR with warmup, and resumable checkpoints.",
                  "Evaluated the final checkpoint on HellaSwag and published it to Hugging Face.",
                ]}
              />
            </Role>

            <Role
              title="NexusBank AI"
              org="LangGraph, Google Gemini, FastAPI"
              meta="2026"
            >
              <Bullets
                items={[
                  "Built a multi-agent banking automation system with a LangGraph supervisor that classifies intent and routes to customer, risk/fraud, and credit/loan specialists.",
                  "Defined 13 tools across simulated banking APIs covering balances, transaction history, fraud analysis, loan eligibility, and EMI calculation.",
                ]}
              />
            </Role>

            <Role
              title="CollegeSmartGuard"
              org="PyTorch, OpenCV, Video Classification"
              meta="2026"
            >
              <Bullets
                items={[
                  "Built a real-time pipeline to detect falls, violent activity, and overcrowding from live CCTV feeds, with automatic incident clip extraction and logging.",
                  "Combined pose estimation with temporal action recognition and per-event logic; trained on 1,576 clips with an A100, bf16, and torch.compile.",
                ]}
              />
            </Role>

            <Role
              title="Enterprise RAG Chatbot"
              org="FastAPI, ChromaDB, Gemini"
              meta="2026"
            >
              <Bullets
                items={[
                  "Implemented a retrieval-augmented generation backend over enterprise documents with a persistent ChromaDB vector collection and cosine-similarity retrieval.",
                  "Built async session and message persistence with aiosqlite and typed Pydantic request and response models.",
                ]}
              />
            </Role>
          </section>

          {/* skills */}
          <section className="mt-4">
            <SectionTitle>Technical Skills</SectionTitle>
            <dl className="space-y-1 text-[0.75rem] leading-[1.45]">
              {[
                { k: "Languages", v: "Python, Java, SQL, C" },
                { k: "ML & Data", v: "scikit-learn, NumPy, Pandas, Matplotlib, feature engineering, model evaluation" },
                { k: "Deep Learning", v: "PyTorch, TensorFlow, OpenCV, Hugging Face Transformers, computer vision, NLP" },
                { k: "GenAI & Agents", v: "LLMs, vLLM, LangGraph, Google Gemini, Ollama, OpenAI-compatible APIs" },
                { k: "Backend & Infra", v: "FastAPI, REST APIs, Docker, Docker Hub, Git, GitHub, Linux" },
              ].map((row) => (
                <div key={row.k} className="flex gap-2">
                  <dt className="w-[6.5rem] shrink-0 font-semibold text-neutral-900">{row.k}</dt>
                  <dd className="text-neutral-700">{row.v}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* certifications */}
          <section className="mt-4">
            <SectionTitle>Certifications</SectionTitle>
            <p className="text-[0.75rem] leading-[1.5] text-neutral-700">
              AWS Certified Cloud Practitioner (Sep 2026) · NVIDIA Computer Vision for
              Industrial Inspection (Dec 2025) · Coursera Deep Learning Specialization ·
              Python for Data Science
            </p>
          </section>
        </div>
      </div>

      <p className="shell no-print mt-6 text-center font-mono text-[0.625rem] uppercase tracking-[0.12em] text-faint">
        Prefer a PDF? The download button above serves a print-ready copy.
      </p>
    </div>
  );
}