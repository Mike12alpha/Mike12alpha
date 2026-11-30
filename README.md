<div align="center">

# Mubashir Hussain

### I run the business and I write the code.

**General Manager** · **AI Engineer** · **Product & Program Manager** · **Founder**

Software engineer from NUST. Four years a Captain in the Pakistan Army, commanding 350+ personnel.<br>
Today I run four departments and a P&L, lead product for a Gulf PropTech SaaS, and still ship the systems myself.

[![Portfolio](https://img.shields.io/badge/Portfolio-mike12alpha.github.io-6C8CFF?style=for-the-badge&logo=googlechrome&logoColor=white)](https://mike12alpha.github.io)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mubashir-hussain-a222bb271/)
[![Email](https://img.shields.io/badge/mike12alpha@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mike12alpha@gmail.com)
[![Phone](https://img.shields.io/badge/+92_349_4915301-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](tel:+923494915301)

`35+ projects shipped` · `Lahore, Pakistan` · `Open to senior roles & collaborations`

</div>

---

## How I put AI into systems that matter

I follow one rule in every AI feature I ship: **the model proposes, deterministic code checks it, and a person signs off on anything with consequences.** That rule is the reason I can put AI near payroll, clinical notes and money.

- **PM copilot.** A Trust Ledger and five autonomy levels decide what an agent may do on its own. Its prompt-injection red-team suite passes 17 of 17.
- **Search & growth control plane.** Agents can only propose typed actions. One gateway executes them, and a kill switch stops everything.
- **HR ERP.** AI writes the narrative paragraphs of an HR letter. The figures come from the database, and a second person approves before it goes out.
- **Finance app.** "2000 on petrol" typed in Roman Urdu becomes a *draft* transaction. Nothing is posted until you confirm it.
- **Trading stack.** The LLM writes the daily market brief and has no code path to the order gateway.

---

## Two tracks, one person

Most people are strong in one of these columns. My value is in having both. I can architect a system, build it, hire the team, and own the P&L it sits inside.

<table>
<tr>
<td width="50%" valign="top">

### `</>` Engineering & Product

**AI & agents**<br>
Multi-agent orchestration · LangGraph · Claude · GPT · Gemini · Groq (gpt-oss) · Hugging Face / Transformers.js · RAG with hybrid search & reranking · pgvector · ONNX · OCR · Computer vision · Prompt-injection evals

**Frontend**<br>
Next.js 14–16 · React 19 · TypeScript · Tailwind v4 · shadcn/ui · Radix · TanStack Query/Table · Zustand · Recharts · D3 · GSAP · Lenis · Three.js / R3F · Sanity · TipTap · i18n & RTL

**Backend**<br>
Node.js · Express 5 · NestJS 11 · FastAPI · .NET 10 / ABP · REST · OpenAPI · Microservices · Modular monoliths · Kafka + Avro · BullMQ · Hangfire · Dramatiq · Transactional outbox · Multi-tenant SaaS

**Mobile & extensions**<br>
React Native · Expo · Flutter / Riverpod · Offline command queues · SQLCipher · Biometrics · Push · Geofencing · OTA updates · Chrome extensions (MV3)

**Data & quant**<br>
PostgreSQL (row-level security) · Prisma · Drizzle · SQLAlchemy · EF Core · MongoDB · Redis · Elasticsearch · Supabase · LightGBM · Walk-forward & CPCV backtesting · MLflow

**DevOps & QA**<br>
Docker · Kubernetes (HPA, PDB) · Prometheus · Grafana · OpenTelemetry · GitHub Actions · Coolify · Vercel · Cloudflare Workers · Turborepo · Playwright · Vitest · Jest · axe-core · Lighthouse CI

**Security**<br>
Auth.js · better-auth · OpenIddict · JWT/JWKS · TOTP 2FA · RBAC · Envelope encryption · SSRF guards · Hash-chained audit logs · Network hardening

</td>
<td width="50%" valign="top">

### `◆` Leadership & Operations

**General management**<br>
Strategic planning · P&L ownership · OKRs · Board reporting · Governance frameworks · Multi-department oversight · Budget management · Crisis management

**People & HR**<br>
Talent acquisition · Technical recruitment · HR strategy · Organisational development · Performance management · Compensation & benefits · L&D · HRIS & payroll · Employee relations · Workforce planning

**Program delivery**<br>
Agile · Scrum · JIRA · MS Project · Risk management · Stakeholder management · Requirements & specs · 10+ concurrent projects

**Product**<br>
Product strategy · Go-to-market · SaaS · Roadmapping · User research · KPI tracking · A Gulf SaaS taken from idea to live launch in under 12 months

**Growth**<br>
B2B sales · Enterprise client acquisition · Pipeline management · Proposal writing · Account management · Partnerships · IT staff augmentation · Digital marketing & SEO

**Crisis command**<br>
NCOC national COVID-19 response team · 2022 flood relief operations · 350+ personnel commanded

</td>
</tr>
</table>

> **How the two tracks help each other.** I built an HR ERP because I run HR, so I knew which screens mattered before I wrote one. I can interview engineers properly because I have been one: I read the code and can tell a good candidate from a confident one. And the delivery dates I set hold, because I know what the build costs.

---

## The work

Everything I have built or contributed to, grouped by kind. Most of it is private client or company work, so names are withheld and each write-up stops at what the system does and how it is built. *(team)* marks builds where other engineers wrote a large share of the code.

### HR & Office ERP

My most complete system, now in its second generation. I run the HR department, so I built it around the work that hurts every month. **233 data models**, 149 migrations, 137 web pages and an Expo mobile app, all on one Express 5 / Prisma 7 API.

| Area | What's in it |
|---|---|
| **Payroll & compliance** | Statutory payroll for Pakistan: provident fund, EOBI and income-tax remittances, annual tax statements, bonus bank batches, final settlements |
| **Attendance** | Push ingest from biometric terminals, device-to-employee mapping, geofenced mobile check-in, period locks |
| **Hiring** | AI résumé screening with a per-run cost ledger, assessments, interview self-booking, talent pool, reference checks, e-signed offers |
| **Admin** | Assets, inventory, procurement, bills, expenses, petty cash, travel, vendors, contracts |
| **Governance** | Workflow engine, access reviews, privacy-incident and retention registers, compliance calendar, API keys and webhooks |
| **Mobile** | Biometric unlock, push, OTA updates, approvals inbox, payslips, leave, attendance corrections |

`Next.js 16` `Expo / React Native` `TypeScript` `Express 5` `Prisma 7` `PostgreSQL` `OpenAI-compatible LLMs` `Tesseract OCR` `TanStack Query` `Zustand` `Playwright`

### Household Finance Platform

Personal finance built around how Pakistani households really handle money. Joint family budgets, gold, property and the *kameti* (a rotating savings committee) sit alongside bills, cards and shared expenses. Underneath is a double-entry ledger.

- Postgres row-level security with policies generated from the schema. Every write carries an idempotency key, and the audit log, change feed and outbox commit in the same transaction.
- A Flutter app with an encrypted local store and an offline command queue that replays safely once the network is back.
- Type a line in Roman Urdu or English, and it becomes a draft entry waiting for your approval.
- 159 tables, 58 migrations, ~340 API routes, 13 architecture decision records, 190+ test files.

`Next.js 15` `NestJS 11` `Drizzle` `PostgreSQL + RLS` `Flutter / Riverpod` `SQLCipher` `Groq` `Turborepo` `Vitest` `Playwright`

### Multi-Agent PM Copilot

It started as five agents and a Trust Ledger. It is now a multi-tenant project-management platform, and the agents run on top of a real scheduling engine.

- An orchestrator directs Planning, Document Intelligence, Risk, Meeting and Communication agents. Five autonomy levels apply, and risky actions need two approvals.
- A deterministic critical-path scheduler with calendars and baselines, plus earned-value finance, RAID and change control, and Monte Carlo scenarios.
- Grounded RAG: on-device embeddings and reranking, hybrid pgvector + full-text search with reciprocal rank fusion, and a separate groundedness check on every answer.
- A prompt-injection scanner with a red-team eval, TOTP MFA, Postgres RLS tenancy, OpenTelemetry. 66 tables, 80 API routes, 234 passing tests.

`Next.js 16` `Drizzle` `PostgreSQL + pgvector` `Groq (gpt-oss 20B / 120B)` `Transformers.js` `Zod` `Vitest`

### AI Search & Growth Control Plane

SEO and answer-engine optimisation where AI can suggest changes but cannot make them by itself. Agents propose typed actions, deterministic services decide, and one gateway executes against GitHub (as pull requests), WordPress (as drafts) or Webflow (staged). A draft may only make claims that are on an approved list. An AI-visibility panel asks models the questions buyers ask and reports how often a brand comes up, with bootstrap confidence intervals instead of a single flattering number.

- 21-package monorepo, 86 tables, 152 test files, agency → client → brand isolation through row-level security
- Envelope-encrypted credentials, an SSRF-guarded fetcher, a hash-chained audit log, a kill switch

`Next.js 16` `better-auth` `Drizzle` `PostgreSQL + pgvector` `Anthropic SDK` `Lighthouse` `GitHub Actions`

### Quant Research & Execution Stack

Two generations of a crypto trading system. I built them to test, honestly, whether there is an edge before any real money moves. So far there isn't, and the system reports that: a qualification gate is blocking new entries because no strategy campaign has passed. Paper and exchange-demo accounts only.

- **Gen 1, research platform:** LightGBM forecasts with triple-barrier labels and purged cross-validation, a survivorship-free universe, and a vectorised simulator reconciled against Freqtrade's backtester. 16 Python packages, 73 test files.
- **Gen 2, execution system:** 47 strategies through anchored walk-forward, a family-wide SPA test, deflated Sharpe and PBO, and 17 pre-registered experiments. One order gateway with a journal, caps and lease fencing; a 2% daily loss limit, a 5% seven-day drawdown limit, exit watchdogs and a dead-man heartbeat.

`Python` `FastAPI` `CCXT` `LightGBM` `Freqtrade` `MLflow` `PostgreSQL` `LangGraph` `Next.js console` `pytest + Hypothesis`

### Hospital Management System

Twelve clinical and business domains (patient, EHR, appointments, inpatient, lab, radiology, pharmacy, billing, compliance, notifications, auth and an integration bus) plus four Python AI services: prescription safety, ambient clinical notes, revenue-cycle intelligence and analytics.

It began as 30+ containers, with one process, one database and one Kafka topic set per domain. Once it was clear that this was more machinery than the problem needed, I consolidated it into a **modular monolith**.

`TypeScript` `Node / Express` `Python / FastAPI` `Kafka + Avro` `PostgreSQL` `Redis` `MongoDB` `Elasticsearch` `Kubernetes (HPA / PDB)` `Prometheus` `OpenAPI`

---

### AI agents & applied ML

| Project | What it does | Stack |
|---|---|---|
| **Agentic Content Platform** | A Kanban board where each column is an agent: Research → Outline → Draft → Fact-Check → SEO → Publish. Human gates are configurable per column, and finished pieces publish to WordPress, Ghost, Webflow and Shopify | LangGraph · Claude SDK · BullMQ · Supabase · TipTap |
| **[Farmer Advisory AI](https://github.com/Mike12alpha/zamindarai)** | Built for the HEC Generative AI Hackathon, Cohort 3. Four agents in English and Urdu script with full right-to-left layout: crop disease from a photo, live mandi prices, soil advice over RAG, and contracts as PDFs with QR verification | Next.js 16 · FastAPI · Gemini · ChromaDB |
| **Lead-Gen Agent Swarm** | 11 Python agents (one orchestrator, ten workers) turn an ideal-customer profile into deduplicated, quality-checked, CRM-ready leads, with a web console | Python · Groq · MongoDB · React |
| **Lost & Found Matching** | Matches lost and found reports for institutions on image, text, place and time. The owner answers verification questions, and a person approves every handover. Faces are blurred for privacy | FastAPI · pgvector · ONNX (SigLIP 2) · Dramatiq · Next.js 16 |

### Platforms & SaaS

| Project | What it does | Stack |
|---|---|---|
| **HR Lifecycle Platform** | Recruitment to offboarding: careers site, AI CV screening, proctored online tests, interview self-booking with Google Calendar and Meet, multi-signer e-signature, onboarding, probation reviews, payroll, knowledge base | Next.js 16 · Supabase · Cloudflare Workers · TipTap · pdf-lib |
| **School Management SaaS** *(team)* | Multi-tenant platform for small and mid-sized schools, with tenant isolation, background jobs, document storage and a LangGraph agent layer | Next.js 16 · Prisma · Auth.js v5 · BullMQ · S3 / MinIO |
| **Cold-Email Outreach SaaS** | Mailbox rotation across SMTP, Gmail and Microsoft 365, branching sequences with spintax and A/B variants, SPF/DKIM/DMARC checks, warm-up, unified inbox, Stripe credits. Ships with a TypeScript SDK and Zapier and Make integrations | .NET 10 · ABP · EF Core · Hangfire · React 19 |
| **WhatsApp Messaging SaaS** *(team)* | Multi-tenant messaging API with paced send lanes, CRM pipelines, follow-up sequences, AI auto-replies under per-tenant budgets, signed webhooks, card billing, and TypeScript and .NET SDKs | NestJS 11 · Fastify · Drizzle · Redis · OpenTelemetry |
| **Esports Tournament Platform** | Four-arena event system: projector wall, fair draws with SHA-256 receipts and an offline verifier, knockout brackets, and results that need two officials to confirm | Next.js 16 · PostgreSQL · SSE · Playwright + axe |
| **Unit Property Management** | Asset accountability with a three-role approval workflow, barcode/QR scanning, admin-issued PIN verification and live notifications. Self-hosted, no cloud dependency | Next.js 16 · Prisma · PostgreSQL · Docker |
| **Staff Attendance System** | Attendance for administrative staff, with a Python API behind a React front end | FastAPI · SQLAlchemy · Next.js |
| **Financial Analysis Dashboard** | Internal financial reporting with interactive charts, URL-synced filters and a command palette | Next.js · Recharts · nuqs · Base UI |

### Scraping & lead generation

| Project | What it does | Stack |
|---|---|---|
| **[Universal Lead Generator](https://github.com/Mike12alpha/uk-sme-tech-auditor)** | Apify Actor: describe your ideal customer in plain English, and it searches four sources in parallel and scores every lead 0–100 | Apify · Crawlee · Playwright · Groq |
| **Maps Lead Generation Actor** | Finds businesses by location and category, then enriches each into a sales-ready lead with decision-maker, email and socials, delivered as a formatted Excel file | Apify · Crawlee · Playwright · MongoDB |
| **LinkedIn Lead Scraper** | Turns a people search into structured leads with names, titles, companies and optional full profiles, on a versioned output schema | Apify · Crawlee · Playwright |
| **Maps Data Exporter** *(team)* | Chrome extension that searches Maps across several locations, filters by keyword, exports CSV and pushes leads into a CRM with hash-based deduplication | JavaScript · Manifest V3 |

### Websites & portals

| Project | What it does | Stack |
|---|---|---|
| **Real-Estate Agency Site** | Launch site for an estate agency, with a data layer shaped so a backend service can replace the CMS later without touching a page | Next.js 16 · Sanity · Tailwind 4 · Docker |
| **Technology Group Site** | Marketing, ecosystem and careers site with 3D scenes and scroll-driven motion | Next.js 16 · R3F · GSAP · Lenis · Motion |
| **Software Consultancy Site** *(team)* | Animation-driven rebuild covering two ERP products, seven services, eight industries, regional pages and case studies | Next.js 16 · GSAP · Lenis · Resend |
| **Software Consultancy Corporate Site** | 49-page static export served by nginx, with structured data for search and AI answer engines | Next.js 14 · Framer Motion · Docker |
| **School SaaS Marketing Site** | 51 pages. Every product claim renders from an evidence registry, and the build fails if an unverified claim appears. Demo and quote requests go through a rate-limited lead outbox | Next.js 16 · Prisma · Playwright |
| **Outreach SaaS Marketing Site** | 33 pages with MDX content, an `llms.txt`, and Lighthouse CI gates | Next.js 16 · MDX · Vitest · Lighthouse CI |
| **Finance App Marketing Site** | 34-page product site | Next.js 15 · Drizzle · Tailwind 4 |
| **Executive Portfolio** | Scroll-through career site with a web CV, print styles, meeting-request forms, an embedded CMS studio and an AI guide | Next.js · Sanity · Groq |
| **Client 3D Portfolio** | The camera flies through six procedurally built worlds as you scroll, with post-processing and an AI companion | Next.js 16 · React Three Fiber · GSAP · Sanity · Groq |
| **Media Toolkit** | Video downloader, URL shortener with custom aliases, QR codes and click analytics, self-hosted | Next.js 14 · Docker · Coolify |
| **WordPress & AI-assisted builds** | WordPress themes for an IT staffing company and a real-estate agency, a product site for a fleet parking-fine scanning app, and static landing pages | WordPress · Elementor · Vite |

### Teaching

| Project | What it does | Stack |
|---|---|---|
| **Internship Curriculum** | A full-stack assessment project and teaching material I wrote for the interns I onboard | React · Express · MongoDB · JWT |

---

## Beyond the code

The Army taught me what engineering school didn't: how to make a decision with incomplete information, quickly, when the outcome matters. I was selected for Pakistan's national COVID-19 crisis team, one of very few junior officers chosen from a 350-strong command, and I led flood relief operations in 2022. I also ran fifteen-plus cybersecurity audits across a 2,000-user network, with zero reported breaches in two years.

I still run delivery that way: make the call, write down why, and check it against what actually happened.

---

<div align="center">

**17+ certifications** across Generative AI · AI agents · Product · Program management · HR · Digital marketing · Health & safety

**Open to** Head of Engineering / GM / Program Director roles · AI product collaborations · IT staff augmentation partnerships

[Portfolio](https://mike12alpha.github.io) · [LinkedIn](https://www.linkedin.com/in/mubashir-hussain-a222bb271/) · [mike12alpha@gmail.com](mailto:mike12alpha@gmail.com) · [+92 349 4915301](tel:+923494915301)

</div>
