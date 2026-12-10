/* Content data — edit here to update the site. */

const U = (id, w = 720) => `https://images.unsplash.com/${id}?w=${w}&q=80&fit=crop&auto=format`;

/* Instagram posts from @evolveedge.co (managed by Ayesha) */
window.POSTS = [
  {
    cat: "ai", group: "Explaining AI in plain language", date: "10 Nov 2026", type: "Post",
    title: "The coffee pot that started automation",
    tags: ["#AIAutomation", "#AIAgents", "#WorkflowAutomation"],
    url: "https://www.instagram.com/p/DfkAR_UmypN/",
    img: U("photo-1495474472287-4d71bcdd2085"), tone: "lime"
  },
  {
    cat: "ai", group: "Explaining AI in plain language", date: "6 Nov 2026", type: "Carousel",
    title: "AI agents are not chatbots with extra steps",
    tags: ["#AIAgents", "#AIWorkflow", "#SaaSDevelopment"],
    url: "https://www.instagram.com/p/DfZJh0GFYDB/",
    img: U("photo-1677442136019-21780ecad995"), tone: "violet"
  },
  {
    cat: "ai", group: "Explaining AI in plain language", date: "27 Oct 2026", type: "Carousel",
    title: "Demo-ready versus production-ready",
    tags: ["#AIAgents", "#ProductEngineering", "#GenerativeAI"],
    url: "https://www.instagram.com/p/DfACxZkFkGO/",
    img: U("photo-1555066931-4365d14bab8c"), tone: "orange"
  },
  {
    cat: "ai", group: "Explaining AI in plain language", date: "28 Sep 2026", type: "Awareness",
    title: "A familiar voice is no longer proof",
    tags: ["#aivoicecloning", "#scamalert", "#cybersecurityawareness"],
    url: "https://www.instagram.com/p/Dd1DlLaiMxB/",
    img: U("photo-1478737270239-2f02b77fc618"), tone: "pink"
  },
  {
    cat: "culture", group: "Team culture and reels", date: "30 Oct 2026", type: "Reel",
    title: "Team cricket day",
    tags: ["#TeamCricket", "#CompanyCulture"],
    url: "https://www.instagram.com/reel/DfG9caJoKOj/",
    img: U("photo-1531415074968-036ba1b575da"), tone: "lime"
  },
  {
    cat: "culture", group: "Team culture and reels", date: "7 Nov 2026", type: "Reel",
    title: "A note, a KitKat and the team",
    tags: ["#officefamily", "#culture", "#support"],
    url: "https://www.instagram.com/reel/DfbyanfRkdh/",
    img: U("photo-1522202176988-66273c2fd55f"), tone: "violet"
  },
  {
    cat: "culture", group: "Team culture and reels", date: "21 Oct 2026", type: "Reel",
    title: "The server went down. One click.",
    tags: ["#DevLife", "#techreels"],
    url: "https://www.instagram.com/reel/DewJPTkoJGK/",
    img: U("photo-1558494949-ef010cbdcc31"), tone: "orange"
  },
  {
    cat: "culture", group: "Team culture and reels", date: "23 Oct 2026", type: "Post",
    title: "Laptop, Claude and too much coffee",
    tags: ["#DeveloperLife", "#CoffeeAndCode"],
    url: "https://www.instagram.com/p/De1L2h5hMxR/",
    img: U("photo-1497032628192-86f99bcd76bc"), tone: "pink"
  },
  {
    cat: "hiring", group: "Employer branding and hiring", date: "5 Oct 2026", type: "Carousel",
    title: "An honest look at career growth in tech",
    tags: ["#careergrowth", "#techcareer", "#careerjourney"],
    url: "https://www.instagram.com/p/DeHlwwyiHKB/",
    img: U("photo-1552664730-d307ca884978"), tone: "lime"
  },
  {
    cat: "hiring", group: "Employer branding and hiring", date: "29 Sep 2026", type: "Hiring",
    title: "We're hiring: Software Engineer (Lahore)",
    tags: ["#WeAreHiring", "#TechHiring"],
    url: "https://www.instagram.com/p/Dd3RW7MiNyP/",
    img: U("photo-1521737604893-d14cc237f11d"), tone: "violet"
  },
  {
    cat: "moments", group: "Cultural moments", date: "9 Nov 2026", type: "Post",
    title: "Allama Iqbal Day",
    tags: ["#AllamaIqbalDay", "#Pakistan", "#Lahore"],
    url: "https://www.instagram.com/p/DfgbFFzjWhk/",
    img: U("photo-1567157577867-05ccb1388e66"), tone: "orange"
  }
];

/* Evolve Edge productized solutions (evolveedge.co/solutions) */
window.CASES = [
  {
    slug: "mvp-sprint", cat: "Accelerator", name: "MVP Sprint", tagline: "2 weeks to production",
    summary: "A production-grade MVP in 14 days: a product with real users, not a demo.",
    stats: [["14", "days to launch"], ["5", "core deliverables"], ["100%", "production-deployed"]],
    outcome: "Average time from kickoff to first paying customer: 18 days.",
    build: ["Auth & user management", "Payments & billing (Stripe Checkout, subscriptions, portal)", "Database & API (Postgres, Prisma, REST or tRPC)", "CI/CD & observability (GitHub Actions, preview deploys, alerts)"],
    timeline: [["Day 1–2", "Scoping & architecture"], ["Day 3–7", "Core build"], ["Day 8–12", "Polish & billing"], ["Day 13–14", "Deploy & 90-min handover"]],
    stack: ["Next.js", "TypeScript", "Postgres", "Redis", "Stripe", "Vercel", "GitHub Actions"],
    quote: "Production-ready means your auditors, your ops team, and your on-call engineers all agree the system is sound.",
    img: U("photo-1555066931-4365d14bab8c", 800), url: "https://evolveedge.co/solutions/mvp-sprint"
  },
  {
    slug: "agent-foundry", cat: "Accelerator", name: "Agent Foundry", tagline: "Tool-using AI in 14 days",
    summary: "A production AI agent integrated into your stack, with evals, observability and guardrails.",
    stats: [["14", "days to production"], ["6", "core deliverables"], ["p95", "latency SLO"]],
    outcome: "Median time from first token to production deployment: 12 days.",
    build: ["Agent design & tool definition", "Tool integration & retrieval", "Eval harness", "Observability & cost controls (OpenTelemetry)", "Human-in-the-loop hooks"],
    timeline: [["Day 1–3", "Scoping"], ["Day 4–8", "Core build"], ["Day 9–12", "Eval & hardening"], ["Day 13–14", "Deploy & handover"]],
    stack: ["LangGraph", "OpenAI", "Anthropic", "TypeScript", "Python", "Postgres", "Redis", "OpenTelemetry"],
    quote: "We don't ship AI without an eval harness. It's the only way to know the system is actually working in production.",
    img: U("photo-1620712943543-bcc4688e7485", 800), url: "https://evolveedge.co/solutions/agent-foundry"
  },
  {
    slug: "voice-pilot", cat: "Accelerator", name: "Voice Pilot", tagline: "Live voice agent in 21 days",
    summary: "A sub-second voice agent deployed on real telephony in three weeks.",
    stats: [["21", "days to live calls"], ["<250ms", "target turn latency"], ["220ms", "avg achieved"]],
    outcome: "Average turn latency achieved: 220ms end-to-end.",
    build: ["STT/TTS pipeline (Deepgram, ElevenLabs / Play.ai)", "Telephony (Twilio, PSTN, SIP, WebRTC)", "Conversation design: turn-taking, barge-in, silence", "Function calling & CRM sync", "PII redaction & compliance"],
    timeline: [["Day 1–3", "Conversation design"], ["Day 4–10", "Pipeline build (first live call by day 8)"], ["Day 11–17", "Integration & hardening"], ["Day 18–21", "Go-live"]],
    stack: ["Twilio", "Vapi", "LiveKit", "Deepgram", "ElevenLabs", "OpenAI Realtime", "Python"],
    quote: "Voice AI is deceptively easy to demo and brutally hard to ship reliably. We focus on production fidelity, not demo polish.",
    img: U("photo-1589254065878-42c9da997008", 800), url: "https://evolveedge.co/solutions/voice-pilot"
  },
  {
    slug: "rag-studio", cat: "Accelerator", name: "RAG Studio", tagline: "Production retrieval in 10 days",
    summary: "Hybrid search, re-ranking and citation attribution, shipped with an eval suite.",
    stats: [["10", "days to production"], ["62%", "avg. accuracy lift"], ["5", "core deliverables"]],
    outcome: "Average retrieval accuracy improvement over a naive baseline: 62%.",
    build: ["Intelligent chunking", "Hybrid search (BM25 + dense, RRF)", "Re-ranking (Cohere / cross-encoder)", "Metadata filtering", "Citation attribution"],
    timeline: [["Day 1–2", "Data audit"], ["Day 3–6", "Ingestion & indexing"], ["Day 7–9", "Retrieval tuning"], ["Day 10", "API & handover"]],
    stack: ["Pinecone", "pgvector", "OpenAI Embeddings", "Cohere Rerank", "LangChain", "FastAPI", "RAGAs"],
    quote: "We don't ship AI without an eval harness. It's the only way to know the system is actually working in production.",
    img: U("photo-1518770660439-4636190af475", 800), url: "https://evolveedge.co/solutions/rag-studio"
  },
  {
    slug: "ai-control-plane", cat: "Platform", name: "AI Control Plane", tagline: "LLM routing & governance",
    summary: "Eval, routing, cost controls and governance for every LLM call. You own it, on AWS, GCP or private cloud.",
    stats: [["4–6", "weeks delivery"], ["6", "core deliverables"], ["1", "gateway for every model"]],
    outcome: "A unified gateway with routing, evals and cost attribution, handed over with a 30-day support SLA.",
    build: ["Unified LLM gateway", "Smart routing", "Eval pipelines", "Cost attribution", "Rate limiting & failover"],
    timeline: [["Week 1", "Audit & design"], ["Week 2–3", "Gateway & routing"], ["Week 4–5", "Evals & observability"], ["Week 6", "Handover + 30-day SLA"]],
    stack: ["LiteLLM", "OpenTelemetry", "Postgres", "Redis", "Grafana", "Prometheus", "TypeScript"],
    quote: "We don't ship AI without an eval harness. It's the only way to know the system is actually working in production.",
    img: U("photo-1451187580459-43490279c0fa", 800), url: "https://evolveedge.co/solutions/ai-control-plane"
  },
  {
    slug: "workflow-mesh", cat: "Platform", name: "Workflow Mesh", tagline: "Durable agentic operations",
    summary: "Long-running agentic workflows on Temporal, with human-in-the-loop gates and full replay.",
    stats: [["4–8", "weeks delivery"], ["6", "core deliverables"], ["100%", "replayable runs"]],
    outcome: "Agentic workflows that survive failures, pause for humans and can be replayed step by step.",
    build: ["Durable execution", "Human-in-the-loop gates", "Multi-agent orchestration", "Replay & debugging", "Admin UI (Next.js dashboard)"],
    timeline: [["Week 1", "Workflow design"], ["Week 2–4", "Core build"], ["Week 5–7", "Admin UI & integrations"], ["Week 8", "Load test & handover"]],
    stack: ["Temporal", "Next.js", "Kubernetes", "ECS", "Slack", "CRM/ERP"],
    quote: "The best strategy is the one your engineering team can actually execute.",
    img: U("photo-1558494949-ef010cbdcc31", 800), url: "https://evolveedge.co/solutions/workflow-mesh"
  },
  {
    slug: "compliance-pack", cat: "Platform", name: "Compliance Pack", tagline: "SOC 2, HIPAA & GDPR scaffolding",
    summary: "Audit-ready infrastructure, policies and controls for regulated AI products.",
    stats: [["7", "wks avg. to first passing audit"], ["7", "core deliverables"], ["3", "frameworks covered"]],
    outcome: "Average time from engagement start to first passing audit: 7 weeks.",
    build: ["Infrastructure hardening (Vault, encryption, audit logs)", "Access controls (MFA, JIT, PAM)", "Policy documentation & DR plans", "Monitoring & alerting", "Vendor risk management", "Audit artifact automation"],
    timeline: [["Week 1", "Gap analysis"], ["Week 2–4", "Infrastructure controls"], ["Week 5–6", "Policies & procedures"], ["Week 7–8", "Audit prep & handover"]],
    stack: ["AWS", "Terraform", "Kubernetes", "Vault", "Datadog", "PagerDuty", "GitHub"],
    quote: "Good infrastructure should be boring. Build it once, document it well, and never think about it in a crisis.",
    img: U("photo-1563986768609-322da13575f3", 800), url: "https://evolveedge.co/solutions/compliance-pack"
  },
  {
    slug: "ai-observability", cat: "Platform", name: "AI Observability", tagline: "See everything your models do",
    summary: "Token cost, latency and quality dashboards for every model call.",
    stats: [["2–4", "weeks delivery"], ["5", "core deliverables"], ["P99", "latency tracked"]],
    outcome: "Per-call traces, cost dashboards and quality scores, with anomaly alerts.",
    build: ["Trace collection (OpenTelemetry)", "Cost dashboards", "Latency analysis (P50/P95/P99)", "Quality scoring", "Anomaly detection"],
    timeline: [["Week 1", "Instrumentation"], ["Week 2–3", "Dashboards & alerts"], ["Week 4", "Quality scoring & handover"]],
    stack: ["OpenTelemetry", "Grafana", "Prometheus", "ClickHouse", "Datadog", "TypeScript", "Python"],
    quote: "Good infrastructure should be boring. Build it once, document it well, and never think about it in a crisis.",
    img: U("photo-1551288049-bebda4e38f71", 800), url: "https://evolveedge.co/solutions/ai-observability"
  },
  {
    slug: "ai-strategy-sprint", cat: "Engagement", name: "AI Strategy Sprint", tagline: "5-day executive workshop",
    summary: "An AI roadmap, a build-vs-buy analysis and a 90-day execution plan.",
    stats: [["5", "days, on-site or remote"], ["4", "core deliverables"], ["90", "day execution plan"]],
    outcome: "A roadmap document, executive summary, vendor shortlist and board-ready deck.",
    build: ["AI readiness assessment", "Use-case prioritization", "Build vs buy analysis", "90-day roadmap"],
    timeline: [["Day 1", "Discovery"], ["Day 2–3", "Analysis & synthesis"], ["Day 4", "Roadmap workshop"], ["Day 5", "Deliverables"]],
    stack: ["Strategy", "Roadmapping", "Vendor analysis"],
    quote: "The best strategy is the one your engineering team can actually execute.",
    img: U("photo-1552664730-d307ca884978", 800), url: "https://evolveedge.co/solutions/ai-strategy-sprint"
  },
  {
    slug: "embedded-ai-team", cat: "Engagement", name: "Embedded AI Team", tagline: "Senior pod for 90 days",
    summary: "Drop-in senior engineers, a PM and an architect who work inside your team.",
    stats: [["90", "days minimum"], ["2–4", "senior engineers"], ["100%", "knowledge transfer"]],
    outcome: "Starts within 2 weeks of signing; ends with a full knowledge transfer to your team.",
    build: ["Full engineering capacity (2–4 senior engineers)", "Product management (senior PM)", "Architecture guidance (staff-level)", "Knowledge transfer"],
    timeline: [["Week 1", "Onboarding"], ["Week 2–10", "Two-week delivery sprints"], ["Week 11–12", "Knowledge transfer"]],
    stack: ["Senior engineers", "PM", "Architect"],
    quote: "The best strategy is the one your engineering team can actually execute.",
    img: U("photo-1522071820081-009f0129c71c", 800), url: "https://evolveedge.co/solutions/embedded-ai-team"
  },
  {
    slug: "architecture-review", cat: "Engagement", name: "Architecture Review", tagline: "Senior staff audit",
    summary: "A staff-level audit of AI architecture, data pipelines and production infrastructure.",
    stats: [["1–2", "weeks delivery"], ["4", "core deliverables"], ["1", "remediation roadmap"]],
    outcome: "A prioritized risk list and remediation roadmap, presented in a readout.",
    build: ["System inventory", "Risk identification", "Performance analysis", "Remediation roadmap"],
    timeline: [["Day 1–3", "Discovery"], ["Day 4–7", "Analysis"], ["Day 8–10", "Report & readout"]],
    stack: ["Audit", "Architecture", "Infra"],
    quote: "The best strategy is the one your engineering team can actually execute.",
    img: U("photo-1504384308090-c894fdcc538d", 800), url: "https://evolveedge.co/solutions/architecture-review"
  },
  {
    slug: "modernization-engine", cat: "Engagement", name: "Modernization Engine", tagline: "Legacy to modern stack",
    summary: "A strangler-pattern migration from a legacy monolith to a modern, maintainable stack.",
    stats: [["12–24", "weeks delivery"], ["0", "downtime events"], ["94%", "incident-free migrations"]],
    outcome: "Average migration completion without production incidents: 94%.",
    build: ["Legacy audit & decomposition", "Strangler-fig extraction", "Data migration (dual-write, shadow mode)", "Test coverage", "Performance validation"],
    timeline: [["Week 1–2", "Legacy audit"], ["Week 3–8", "Extraction sprints"], ["Week 9–20", "Core migration"], ["Week 21–24", "Decommission"]],
    stack: ["Next.js", "TypeScript", "Postgres", "Terraform", "Kubernetes", "GitHub Actions"],
    quote: "Production-ready means your auditors, your ops team, and your on-call engineers all agree the system is sound.",
    img: U("photo-1461749280684-dccba630e2f6", 800), url: "https://evolveedge.co/solutions/modernization-engine"
  }
];
