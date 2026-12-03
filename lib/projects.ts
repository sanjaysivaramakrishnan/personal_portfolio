export type Stat = { value: string; label: string };

export type ProjectLink = { label: string; href: string; note?: string };

export type Decision = {
  title: string;
  body: string;
  tradeoff?: string;
};

export type FlowStep = { label: string; detail?: string };

export type EvalRow = { metric: string; method: string; why: string };

export type Spec = { k: string; v: string };

export type Benchmark = { metric: string; avg: string; min: string; max: string };

export type Diagnostic = { check: string; latency: string; detail: string };

export type Video =
  | { provider: "youtube"; id: string; title: string; caption?: string }
  | { provider: "file"; src: string; poster: string; title: string; caption?: string };

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  year: string;
  oneLiner: string;
  summary: string;
  role: string;
  tags: string[];
  stats: Stat[];
  links: ProjectLink[];
  featured: boolean;
  video?: Video;
  benchmarks?: Benchmark[];
  benchmarkNote?: string;
  diagnostics?: { tool: string; summary: string; rows: Diagnostic[] };
  tldr: string[];
  problem: string[];
  constraints: { title: string; body: string }[];
  flow: FlowStep[];
  decisions: Decision[];
  shipped: string[];
  specs?: Spec[];
  evaluation: EvalRow[];
  next: string[];
};

export const projects: Project[] = [
  {
    slug: "yourllm",
    title: "YourLLM",
    kicker: "Inference infrastructure",
    year: "2026",
    oneLiner:
      "A single Docker image that turns any NVIDIA GPU into an OpenAI-compatible inference server built for AI coding agents.",
    summary:
      "Self-hosted LLM serving at 51.5 tok/s on a 6 GB laptop GPU, with byte-level streaming and 155 passing tests.",
    role: "Solo — design, implementation, packaging, release",
    tags: ["Python", "FastAPI", "vLLM", "Docker", "CUDA", "SSE"],
    stats: [
      { value: "51.5", label: "tok/s · 6 GB GPU" },
      { value: "101.5 ms", label: "TTFT · average" },
      { value: "155", label: "tests passing" },
    ],
    video: {
      provider: "youtube",
      id: "TqL6yAdklPU",
      title: "YourLLM — autonomous coding agents on a 6 GB laptop GPU",
      caption: "Live end-to-end run · autonomous multi-step coding at zero API cost",
    },
    benchmarks: [
      { metric: "Time to first token", avg: "101.5 ms", min: "45.6 ms", max: "212.8 ms" },
      { metric: "Throughput", avg: "51.5 tok/s", min: "43.5 tok/s", max: "55.6 tok/s" },
      { metric: "End-to-end latency", avg: "0.69 s", min: "0.63 s", max: "0.81 s" },
    ],
    benchmarkNote:
      "Three streaming runs against loopback on an RTX 3050 6 GB laptop GPU, serving Qwen 2.5 3B AWQ at 16K context. Single stream, not a concurrency sweep.",
    links: [
      { label: "GitHub", href: "https://github.com/sanjaysivaramakrishnan/YourLLM" },
      { label: "Docker Hub", href: "https://hub.docker.com/r/sanjaydocker832/yourllm" },
      {
        label: "Watch demo",
        href: "https://www.youtube.com/watch?v=TqL6yAdklPU",
      },
    ],
    featured: true,
    tldr: [
      "Teams running AI coding agents either pay per token to a hosted API or lose days wiring vLLM, chat templates, and tool-call parsers by hand.",
      "YourLLM ships that whole stack as one image: an OpenAI-compatible gateway in front of a supervised vLLM engine, with curated model profiles so the parser actually matches the model.",
      "The streaming path is the differentiator. Text is proxied as raw bytes with no JSON re-serialization, and a narrow normalizer repairs the malformed tool-call chunks vLLM 0.7.3 emits.",
      "Verified end to end on a 6 GB RTX 3050 laptop: 51.5 tok/s, 101.5 ms average TTFT, 155 passing tests, and a live Cline session that created and ran a Python file at zero API cost.",
    ],
    problem: [
      "AI coding agents such as Cline, Roo Code, and Continue speak the OpenAI chat API. Pointing one at a local model means standing up vLLM, matching a chat template, and choosing the right tool-call parser — three places to be subtly wrong.",
      "The failure is quiet. The model runs, the agent connects, and then indentation, partial tool calls, or JSON fragments arrive corrupted because something in the middle re-encoded the stream.",
      "Self-hosting is also a security surface. A half-configured GPU box bound to 0.0.0.0 with a plaintext key is a worse outcome than paying for tokens.",
    ],
    constraints: [
      {
        title: "One-command deploy",
        body: "docker run with a model id and a GPU. No compose file, no Python environment on the host.",
      },
      {
        title: "Consumer to datacenter GPUs",
        body: "Support from 6 GB laptop VRAM (Qwen 2.5 3B AWQ) up to 8B models on Ampere, Ada, and Hopper.",
      },
      {
        title: "No shared dependency graph",
        body: "The gateway must not break when vLLM's pins move, and vLLM must not inherit the gateway's packages.",
      },
      {
        title: "Crash-safe",
        body: "A 7B model takes minutes to load. An orchestrator that restarts on a failed health check will loop forever.",
      },
    ],
    flow: [
      { label: "Coding agent", detail: "Cline · Roo · Continue" },
      { label: "FastAPI gateway", detail: "auth · route · raw SSE" },
      { label: "vLLM engine", detail: "supervised process group" },
      { label: "Model weights", detail: "Hugging Face · local volume" },
    ],
    decisions: [
      {
        title: "Proxy bytes, and normalize only what is broken",
        body: "Text streams pass through with aiter_raw: the bytes vLLM emits are the bytes the agent receives, with no deserialize-and-reserialize cycle. That alone was not enough. In live Cline testing, vLLM 0.7.3 dropped the id and type fields from the first tool-call delta and sent finish_reason 'stop' instead of 'tool_calls', which broke client SDKs mid-stream. A narrow normalizer repairs only those malformed chunks and guarantees a terminal finish reason before [DONE].",
        tradeoff:
          "The normalizer is a second code path to test. It deliberately never touches standard text streams, which is what preserves the latency win.",
      },
      {
        title: "Abort generation when the client leaves",
        body: "Pressing stop in an agent cancels the HTTP request, but vLLM keeps decoding into a dead socket. The gateway detects the disconnect and aborts upstream, releasing KV cache for the next request.",
        tradeoff:
          "Requires a request-scoped abort handle threaded through the proxy layer.",
      },
      {
        title: "Supervise with signals, not restart loops",
        body: "vLLM runs in an isolated process group. Shutdown escalates SIGTERM to a 15 second grace period, then SIGKILL, and automatic recovery is bounded rather than infinite.",
        tradeoff:
          "Cold starts after a crash are slower, in exchange for predictable behaviour under load.",
      },
      {
        title: "Store key hashes, never keys",
        body: "Only SHA-256 digests are persisted. The bootstrap key is printed once to container logs and rotated through a local CLI.",
        tradeoff:
          "No key recovery — a lost key is rotated, not retrieved.",
      },
    ],
    shipped: [
      "Open-source (MIT) repository and a public image at sanjaydocker832/yourllm on Docker Hub.",
      "OpenAI-compatible chat completions and model discovery endpoints with SSE streaming and HMAC key auth.",
      "A streaming normalizer that repairs vLLM's malformed tool-call deltas without touching text streams.",
      "Curated model profiles bundling the chat template and tool-call parser per model.",
      "Supervised vLLM lifecycle: 12 explicit states, signal escalation, and a bounded restart window.",
      "Client-disconnect cancellation, a concurrency limiter with HTTP 429 backpressure, and secret redaction in logs.",
      "Pre-flight GPU validation: compute capability 7.0 or higher, driver compatibility, and a VRAM estimate before boot.",
      "Two operator CLIs — yourllm-cli bench for TTFT and throughput, yourllm-cli doctor for six self-diagnostic checks — and a 155-test suite.",
    ],
    diagnostics: {
      tool: "yourllm-cli doctor",
      summary: "6 of 6 passed · 678 ms max",
      rows: [
        {
          check: "Liveness",
          latency: "5 ms",
          detail: "GET /health/live returns HTTP 200 with state READY.",
        },
        {
          check: "Readiness",
          latency: "4 ms",
          detail: "GET /health/ready reports the server is READY for inference.",
        },
        {
          check: "Auth enforcement",
          latency: "4 ms",
          detail: "An unauthenticated /v1/models request is correctly rejected with HTTP 401.",
        },
        {
          check: "Model discovery",
          latency: "15 ms",
          detail: "Authenticated /v1/models lists qwen2.5-3b-awq (1 model available).",
        },
        {
          check: "Streaming completion",
          latency: "366 ms",
          detail: "Streamed a completion with TTFT 347 ms, finish_reason 'stop', and a valid [DONE] terminator.",
        },
        {
          check: "Tool-call compatibility",
          latency: "678 ms",
          detail: "add_numbers returned id and type present with finish_reason 'tool_calls' and a valid [DONE].",
        },
      ],
    },
    specs: [
      { k: "Inference engine", v: "vLLM v0.7.3 (PagedAttention)" },
      { k: "Streaming", v: "Byte-level SSE passthrough + tool-call normalizer" },
      { k: "Key storage", v: "SHA-256 HMAC digests" },
      { k: "Verified on", v: "RTX 3050 6 GB laptop · CC 8.6 · driver 576.93" },
      { k: "GPU floor", v: "Compute capability 7.0" },
      { k: "Model range", v: "1.5B – 32B open weights" },
      { k: "Test suite", v: "155 passing" },
      { k: "Distribution", v: "Docker Hub image · MIT licence" },
    ],
    evaluation: [
      {
        metric: "Throughput under concurrency",
        method: "Repeat the bench sweep at concurrency 1, 4, and 16 instead of a single stream.",
        why: "51.5 tok/s describes one request on a 6 GB laptop. A team cares about the number at 4 and 16.",
      },
      {
        metric: "Hosted-baseline comparison",
        method: "Same model on a hosted API; compare TTFT and cost per million tokens.",
        why: "Self-hosting is only worth the operational burden if the delta is real and measurable.",
      },
      {
        metric: "KV cache reclaimed on abort",
        method: "Compare gpu_cache_usage_perc before and after mid-generation disconnects.",
        why: "The abort is implemented, but the memory actually freed has not been quantified.",
      },
      {
        metric: "Tool-call fidelity across profiles",
        method: "Run the tool-call suite against 7B and 32B profiles and against newer vLLM builds.",
        why: "The normalizer was written against one model and one engine version; parser mismatches are model-specific.",
      },
    ],
    next: [
      "Run the concurrency sweep and publish it next to the single-stream numbers.",
      "Expose Prometheus metrics for TTFT, queue depth, and KV cache pressure.",
      "Validate the normalizer against 7B and 32B profiles before widening the default model list.",
      "Add a multi-model router so one gateway can front several served models.",
    ],
  },
  {
    slug: "gpt2-from-scratch",
    title: "GPT-2 From Scratch",
    kicker: "Pretraining",
    year: "2025",
    oneLiner:
      "A 124M-parameter GPT-2 rebuilt from first principles in PyTorch, then pretrained on 10B tokens of FineWeb-Edu in 8.5 hours on one A100.",
    summary:
      "Full transformer implementation and a real pretraining run with a HellaSwag evaluation.",
    role: "Solo — architecture, training loop, evaluation",
    tags: ["PyTorch", "FineWeb-Edu", "Flash Attention", "DDP", "BF16"],
    stats: [
      { value: "124M", label: "parameters" },
      { value: "10B", label: "tokens" },
      { value: "8.5h", label: "on one A100" },
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/sanjaysivaramakrishnan/gpt2_124m-from-scratch",
      },
      {
        label: "Checkpoint",
        href: "https://huggingface.co/SanjaySivaramakrishnan/log_model_17000",
      },
      {
        label: "LinkedIn post",
        href: "https://www.linkedin.com/posts/sanjay-sivaramakrishnan-m-b4509a291_deeplearning-nlp-llm-activity-7444006832899035136-BhbD",
      },
    ],
    featured: true,
    video: {
      provider: "file",
      src: "/media/gpt2-pretraining.mp4",
      poster: "/media/gpt2-pretraining-poster.jpg",
      title: "GPT-2 From Scratch — HellaSwag evaluation run",
      caption:
        "Screen recording of the evaluation harness generating completion samples from the 124M model after 19,073 steps.",
    },
    tldr: [
      "Implementing GPT-2 is the standard way to claim you understand transformers. Pretraining it to a real benchmark score is the part most people skip.",
      "This is the full stack: causal self-attention, transformer blocks, weight tying, and a training loop with DDP, bf16 autocast, gradient accumulation, torch.compile, and resumable checkpoints.",
      "Trained on 10B tokens across 19,073 steps in roughly 8.5 hours on a single A100, evaluated on HellaSwag, with the final checkpoint published to Hugging Face.",
    ],
    problem: [
      "Most from-scratch transformer repositories stop at 'loss goes down on Shakespeare.' That exercises the forward pass, not whether the architecture, optimizer schedule, and data pipeline hold up at scale.",
      "I wanted the unglamorous parts: gradient accumulation that actually reproduces the target batch size, a cosine schedule with warmup, checkpoint resumption that restores optimizer and dataloader state, and an evaluation harness that is not self-reported vibes.",
    ],
    constraints: [
      {
        title: "One A100, 80 GB",
        body: "No cluster. Data streaming, attention kernel choice, and batch size all had to fit a single device.",
      },
      {
        title: "10B tokens is not a toy",
        body: "The dataloader streams FineWeb-Edu shards without blowing host memory or starving the GPU.",
      },
      {
        title: "Reproducibility",
        body: "Every run had to resume from a checkpoint and continue, not silently restart.",
      },
    ],
    flow: [
      { label: "FineWeb-Edu", detail: "10B tokens" },
      { label: "tiktoken BPE", detail: "GPT-2 vocab" },
      { label: "GPT-2 124M", detail: "12L · 12H · 768d" },
      { label: "HellaSwag eval", detail: "completion-style" },
    ],
    decisions: [
      {
        title: "Flash Attention through SDPA",
        body: "F.scaled_dot_product_attention with is_causal=True gives fused attention kernels without a custom CUDA build. Same math, less memory traffic.",
      },
      {
        title: "524K-token batches by accumulation",
        body: "The A100 cannot hold a 524,288-token batch in one pass. Gradient accumulation reproduces it across micro-steps, which matters because the learning-rate schedule assumes that large batch.",
      },
      {
        title: "Weight tying",
        body: "Token embedding and output head share parameters, as in the original GPT-2. Fewer parameters and better small-model behaviour.",
      },
      {
        title: "Checkpoint the whole world",
        body: "Model, optimizer state, and dataloader position are saved together, so a resumed run is a continuation rather than a new experiment.",
      },
    ],
    shipped: [
      "Full GPT-2 implementation: causal self-attention, MLP, blocks, and a weight-tied output head.",
      "Training loop with DDP, bf16 autocast, gradient accumulation, cosine LR with warmup, and checkpoint resumption.",
      "HellaSwag evaluation harness and a standalone generation CLI with sampling controls.",
      "Final ~1.5 GB checkpoint published on Hugging Face.",
    ],
    specs: [
      { k: "Parameters", v: "~124M" },
      { k: "Config", v: "12 layers · 12 heads · 768 dim · 1024 ctx" },
      { k: "Hardware", v: "1× NVIDIA A100 (80 GB), Lightning.ai" },
      { k: "Training time", v: "~8.5 hours" },
      { k: "Batch size", v: "524,288 tokens (accumulated)" },
      { k: "Learning rate", v: "6e-4 cosine → 6e-5, 500-step warmup" },
      { k: "Optimizer", v: "AdamW β (0.9, 0.95), wd 0.1 on 2D+ params" },
      { k: "Total steps", v: "19,073 (~1 epoch)" },
      { k: "Precision", v: "bfloat16" },
    ],
    evaluation: [
      {
        metric: "HellaSwag",
        method: "Completion-style scoring on the validation split via the included eval script.",
        why: "A real external benchmark, not a training-loss curve.",
      },
      {
        metric: "Loss trajectory",
        method: "Per-step training loss logged and compared across runs.",
        why: "Confirms the schedule, accumulation, and precision settings are behaving.",
      },
    ],
    next: [
      "Put the measured HellaSwag accuracy in the README next to a reference score.",
      "Ablate Flash Attention and torch.compile to quantify what each one actually bought.",
      "Extend to a 350M configuration to find where the single-GPU budget breaks.",
    ],
  },
  {
    slug: "nexusbank-ai",
    title: "NexusBank AI",
    kicker: "Agentic systems",
    year: "2026",
    oneLiner:
      "A LangGraph supervisor that classifies a banking request and routes it to customer, risk, or credit specialists, each backed by tools over a simulated bank API.",
    summary:
      "Multi-agent banking automation with typed routing, narrow tool surfaces, and shared state.",
    role: "Solo — agent design, tools, API",
    tags: ["LangGraph", "Gemini", "FastAPI", "Python", "Tool calling"],
    stats: [
      { value: "4", label: "agents" },
      { value: "13", label: "tools" },
      { value: "Gemini", label: "2.0 Flash" },
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/sanjaysivaramakrishnan/NexusBank-AI",
      },
    ],
    featured: true,
    tldr: [
      "A single agent with thirteen tools has to decide what it is allowed to do on every turn. Splitting the domain makes each agent's tool surface small enough to reason about.",
      "A LangGraph StateGraph supervisor classifies intent and routes to one of three specialists; a shared state object carries structured fields rather than a growing transcript.",
      "Every agent does real tool calling against a simulated bank: balances, transaction history, fraud scoring, loan eligibility, and EMI math.",
    ],
    problem: [
      "Banking requests look similar at the surface — 'what's going on with my account?' — but require different permissions, different tools, and different failure handling.",
      "One monolithic tool-using agent drifts. It answers a balance question with loan advice, or reaches for a fraud tool on a routine lookup.",
      "I wanted to find out how far explicit routing gets you before you need a planner.",
    ],
    constraints: [
      {
        title: "Deterministic routing",
        body: "The supervisor returns a typed route, not free text, so an invalid route fails loudly.",
      },
      {
        title: "Shared state, not chat history",
        body: "Agents need structured fields — customer id, intent, tool results — not an ever-growing transcript.",
      },
      {
        title: "No real bank",
        body: "Tools sit behind an in-memory store with 5 customers, 7 accounts, 20 transactions, and 5 loans, so behaviour is testable.",
      },
    ],
    flow: [
      { label: "Chat UI", detail: "vanilla JS" },
      { label: "FastAPI", detail: "sessions + API" },
      { label: "Supervisor", detail: "intent → route" },
      { label: "3 specialists", detail: "customer · risk · credit" },
      { label: "13 tools", detail: "simulated bank" },
    ],
    decisions: [
      {
        title: "Supervisor over planner",
        body: "A classifier picking one of three routes is cheap, explainable, and debuggable. A free-form planner would be more flexible and considerably harder to trust.",
        tradeoff:
          "Multi-intent requests need a second route or an explicit hand-off.",
      },
      {
        title: "Small tool surfaces",
        body: "Customer has 5 tools, risk has 4, credit has 4. Narrowing the tool list per agent is the single biggest accuracy lever in tool calling.",
      },
      {
        title: "Typed state",
        body: "LangGraph state is a schema, so a missing customer id becomes a validation error rather than a hallucinated account number.",
      },
      {
        title: "Simulated APIs as a seam",
        body: "Every tool is a thin wrapper. Swapping the in-memory store for real core-banking endpoints is a configuration change, not a rewrite.",
      },
    ],
    shipped: [
      "Four agents — one supervisor and three specialists — over a LangGraph StateGraph with conditional routing.",
      "Thirteen tools spanning balances, transaction history, fraud scoring, loan eligibility, and EMI calculation.",
      "FastAPI session layer and chat interface, with eight documented end-to-end use cases.",
    ],
    specs: [
      { k: "Orchestration", v: "LangGraph StateGraph" },
      { k: "Model", v: "Gemini 2.0 Flash" },
      { k: "Agents", v: "Supervisor + customer + risk + credit" },
      { k: "Tools", v: "13 across three domains" },
      { k: "Demo data", v: "5 customers · 7 accounts · 20 transactions · 5 loans" },
      { k: "Backend", v: "FastAPI + Uvicorn" },
    ],
    evaluation: [
      {
        metric: "Routing accuracy",
        method: "Labeled set of roughly 100 requests; measure supervisor route correctness.",
        why: "The supervisor is the system's single point of failure.",
      },
      {
        metric: "Tool-call validity",
        method: "Count malformed or out-of-scope tool calls per 100 turns.",
        why: "The main quality lever in agent design.",
      },
      {
        metric: "Task completion",
        method: "End-to-end pass rate on the eight documented use cases.",
        why: "Proves the routes compose into working workflows.",
      },
    ],
    next: [
      "Add a low-confidence fallback that asks a clarifying question instead of guessing.",
      "Instrument per-hop latency to see where Gemini calls dominate.",
      "Swap the in-memory store for a real API and document what breaks.",
    ],
  },
  {
    slug: "collegesmartguard",
    title: "CollegeSmartGuard",
    kicker: "Computer vision",
    year: "2026",
    oneLiner:
      "A real-time CCTV pipeline that flags falls, violence, and overcrowding, then extracts and logs the incident clip.",
    summary:
      "Video classification and pose-based event detection for campus security, trained on an A100.",
    role: "Solo — pipeline, training, event logic",
    tags: ["PyTorch", "OpenCV", "Video classification", "Pose estimation"],
    stats: [
      { value: "1,576", label: "train clips" },
      { value: "400", label: "val clips" },
      { value: "A100", label: "BF16 training" },
    ],
    links: [
      {
        label: "Request a walkthrough",
        href: "mailto:sanjaysridhar987@gmail.com?subject=CollegeSmartGuard",
        note: "Private repository",
      },
    ],
    featured: true,
    tldr: [
      "Campus CCTV is monitored by people who cannot watch every feed at once. The useful product is not a classifier — it is a short clip of the thing that just happened.",
      "The pipeline samples frames from live feeds, runs pose estimation alongside a temporal action-recognition model, and applies event logic across time to suppress single-frame false positives.",
      "Anomalies trigger clip extraction and an alert, so a guard gets ten seconds of video instead of another dashboard to ignore.",
    ],
    problem: [
      "Frame-level violence classifiers fire on contact sport, hugs, and fast motion. On a live feed that is noise, and noise gets the whole system switched off.",
      "Falls and overcrowding need different signals: torso geometry over time, and density or count trends.",
      "The output has to be actionable within seconds, not a chart reviewed the next morning.",
    ],
    constraints: [
      {
        title: "Small, staged dataset",
        body: "776 Fight and 800 Non-Fight training clips on the Real Life Violence Dataset; 200 and 200 for validation.",
      },
      {
        title: "Single-GPU training budget",
        body: "PyTorch 2.8 with CUDA 12.8, bf16 precision, batch size 128, and torch.compile with max-autotune.",
      },
      {
        title: "Multi-signal events",
        body: "Separate detectors per event type rather than one multi-class head that has to compromise.",
      },
    ],
    flow: [
      { label: "CCTV feed", detail: "live RTSP" },
      { label: "Frame sampling", detail: "temporal window" },
      { label: "Pose + temporal model", detail: "PyTorch" },
      { label: "Event logic", detail: "persistence over N frames" },
      { label: "Clip + alert", detail: "logged incident" },
    ],
    decisions: [
      {
        title: "Pose plus appearance",
        body: "Pose geometry catches falls — torso angle and hip height over time — where an RGB classifier would need far more labelled data. Appearance features catch violence.",
      },
      {
        title: "Temporal smoothing",
        body: "An event must persist across N frames before it fires. That trades a little latency for a large drop in false positives.",
      },
      {
        title: "Clip extraction as the product",
        body: "The alert is a video window with a timestamp, not a label. That is what a guard can actually act on.",
      },
      {
        title: "bf16 and torch.compile",
        body: "On an A100, mixed precision and kernel fusion roughly halve step time, which made iterating on the event logic affordable.",
      },
    ],
    shipped: [
      "Reproducible training and validation split drawn from the Real Life Violence Dataset.",
      "Real-time inference path with frame sampling, pose and temporal detection, and clip logging.",
      "Documented A100 training configuration for repeatable runs.",
    ],
    specs: [
      { k: "Training data", v: "776 Fight / 800 Non-Fight" },
      { k: "Validation data", v: "200 Fight / 200 Non-Fight" },
      { k: "Hardware", v: "NVIDIA A100-SXM4-80GB" },
      { k: "Stack", v: "PyTorch 2.8 · CUDA 12.8" },
      { k: "Precision", v: "bfloat16" },
      { k: "Batch size", v: "128" },
      { k: "Compilation", v: "torch.compile, max-autotune" },
    ],
    evaluation: [
      {
        metric: "Per-class precision / recall / F1",
        method: "Held-out validation split plus a small hand-labeled set of campus-like footage.",
        why: "The public dataset is staged; the hand-labeled set is the honest test.",
      },
      {
        metric: "False positives per camera-hour",
        method: "Run a full day of benign footage and count alerts.",
        why: "This is the metric that decides whether security staff keep the system on.",
      },
      {
        metric: "Alert latency",
        method: "Time from event onset to clip available, reported at p50 and p95.",
        why: "An alert that arrives ten seconds late is not an alert.",
      },
      {
        metric: "Threshold calibration",
        method: "Precision at the operating threshold actually used in deployment.",
        why: "Thresholds tuned on a balanced split rarely survive real-world prevalence.",
      },
    ],
    next: [
      "Publish the benchmarks above once the private evaluation set is complete.",
      "Detect overcrowding with head detection and density estimation rather than raw counts.",
      "Move frame sampling to the edge so only candidate windows leave the camera.",
    ],
  },
  {
    slug: "enterprise-rag",
    title: "Enterprise RAG Chatbot",
    kicker: "Retrieval",
    year: "2026",
    oneLiner:
      "A FastAPI retrieval service that answers questions over enterprise documents using persistent ChromaDB embeddings and grounded Gemini responses.",
    summary:
      "Persistent vector retrieval with session memory, typed boundaries, and grounded generation.",
    role: "Solo — backend architecture, retrieval, API",
    tags: ["FastAPI", "ChromaDB", "Gemini", "Pydantic", "SQLite"],
    stats: [
      { value: "ChromaDB", label: "persistent index" },
      { value: "Gemini", label: "generation" },
      { value: "async", label: "SQLite sessions" },
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/sanjaysivaramakrishnan/Enterprise-RAG-Chatbot",
      },
    ],
    featured: false,
    tldr: [
      "The demo everyone builds is 'chat with a PDF.' The part that matters is what happens to the documents, the sessions, and the vectors after the process restarts.",
      "Documents are chunked and embedded into a persistent ChromaDB collection; conversations and messages persist in async SQLite, so a restart does not wipe context.",
      "Retrieval is cosine similarity over the collection. The backend assembles the top-k passages and asks Gemini for an answer that stays inside the retrieved evidence.",
    ],
    problem: [
      "Internal document search is keyword-based and brittle: the answer exists, just not in the words the employee used.",
      "Naive RAG demos are stateless. Every question is an island, and the index lives in memory until the next deploy.",
      "The product has to remember the conversation and survive a restart.",
    ],
    constraints: [
      {
        title: "Async end to end",
        body: "FastAPI with aiosqlite so session writes never block the event loop.",
      },
      {
        title: "Persistent index",
        body: "A ChromaDB collection on disk, rebuilt only when the corpus actually changes.",
      },
      {
        title: "Typed boundaries",
        body: "Pydantic models for documents, messages, and retrieval results.",
      },
    ],
    flow: [
      { label: "Documents", detail: "ingest" },
      { label: "Chunk + embed", detail: "vectorise" },
      { label: "ChromaDB", detail: "persistent collection" },
      { label: "Cosine top-k", detail: "retrieval" },
      { label: "Gemini", detail: "grounded answer" },
    ],
    decisions: [
      {
        title: "Persist the vector store",
        body: "Re-embedding on every boot is fine for a demo and unacceptable for a corpus. A persistent Chroma collection makes the index a deployment artifact instead of a warm-up cost.",
      },
      {
        title: "SQLite for conversations",
        body: "Sessions and messages are small and relational. aiosqlite gives async access without standing up Postgres for a single-service app.",
      },
      {
        title: "Retrieve, then generate",
        body: "The model never sees the corpus, only the top-k passages. That bounds cost and makes grounding auditable.",
      },
      {
        title: "Pydantic at the edges",
        body: "Request and response schemas stop the retriever and the LLM client from quietly disagreeing about shape.",
      },
    ],
    shipped: [
      "FastAPI backend with persistent document storage and conversation history.",
      "ChromaDB retrieval over cosine similarity with a persistent collection.",
      "Gemini responses conditioned on retrieved passages.",
      "Pydantic request and response models across the API surface.",
    ],
    specs: [
      { k: "Backend", v: "FastAPI + Pydantic" },
      { k: "Vector store", v: "ChromaDB, persistent collection" },
      { k: "Similarity", v: "Cosine" },
      { k: "Sessions", v: "aiosqlite" },
      { k: "Generation", v: "Google Gemini API" },
    ],
    evaluation: [
      {
        metric: "Retrieval recall@k",
        method: "Held-out question and answer pairs with known source passages.",
        why: "If the right passage is not retrieved, no prompt can rescue the answer.",
      },
      {
        metric: "Faithfulness",
        method: "RAGAS scoring of generated answers against retrieved context.",
        why: "Detects answers that are fluent but unsupported by the sources.",
      },
      {
        metric: "Answer relevancy",
        method: "RAGAS comparison of the response against the asked question.",
        why: "Catches retrieval that is topically close but unhelpful.",
      },
      {
        metric: "Chunk-size ablation",
        method: "Sweep chunk size and overlap, measuring recall@k against context tokens.",
        why: "The largest single lever on retrieval quality.",
      },
    ],
    next: [
      "Add the RAGAS harness and publish baseline numbers.",
      "Hybrid retrieval (BM25 plus dense) for exact identifiers such as policy numbers.",
      "Rerank the top-k before generation.",
    ],
  },
];

export type ExtraProject = {
  title: string;
  year: string;
  description: string;
  tags: string[];
  href: string;
};

export const extras: ExtraProject[] = [
  {
    title: "CureSight",
    year: "2025",
    description:
      "A symptom-to-diagnosis application with modular preprocessing pipelines, feature engineering, and inference endpoints behind a simple collection UI.",
    tags: ["Python", "scikit-learn", "NLP"],
    href: "https://github.com/sanjaysivaramakrishnan/CureSight-Medical-diagnosis-app",
  },
  {
    title: "AI Product Quality Intelligence",
    year: "2026",
    description:
      "Computer-vision experiments for automated product quality inspection — the kind of defect-detection work that has to survive real lighting and real throughput.",
    tags: ["Python", "Computer vision"],
    href: "https://github.com/sanjaysivaramakrishnan/AI-Powered-Product-Quality-Intelligence-System",
  },
  {
    title: "Q-Learning Control",
    year: "2026",
    description:
      "A tabular Q-learning controller implemented against Gymnasium environments, kept as a check on the fundamentals.",
    tags: ["Reinforcement learning", "Gymnasium"],
    href: "https://github.com/sanjaysivaramakrishnan/Implementation-of-Q-Learning-Control-Algorithm-using-Gymnasium",
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const featuredProjects = projects.filter((p) => p.featured);

export const caseStudyOrder = projects.map((p) => p.slug);