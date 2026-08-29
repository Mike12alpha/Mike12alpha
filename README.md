<div align="center">

# Mubashir Hussain

### I run the business and I write the code. Most people do one.

**General Manager** · **AI Engineer** · **Product & Program Manager** · **Founder**

Software engineer from NUST. Four years a Captain in the Pakistan Army, commanding 350+ personnel.<br>
Now running four departments and a P&L, while shipping ERPs, microservices platforms and multi-agent AI.

[![Portfolio](https://img.shields.io/badge/Portfolio-mike12alpha.github.io-6C8CFF?style=for-the-badge&logo=googlechrome&logoColor=white)](https://mike12alpha.github.io)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mubashir-hussain-a222bb271/)
[![Email](https://img.shields.io/badge/mike12alpha@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mike12alpha@gmail.com)
[![Phone](https://img.shields.io/badge/+92_349_4915301-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](tel:+923494915301)

`18+ systems shipped` · `Lahore, Pakistan` · `Open to senior roles & collaborations`

</div>

> **Most of my work is private.** Client and company systems live in private repos under NDA, so what follows describes what each one does and how it is built, not what is inside it. Project names are generalised for the same reason.

---

## Two tracks, one person

Most people give you one of these columns. The reason I'm useful is the seam between them. I can architect a system, build it, hire the team, and then own the P&L it sits inside.

<table>
<tr>
<td width="50%" valign="top">

### `</>` Engineering & Product

**AI & agents**<br>
Multi-agent orchestration · LangGraph · LangChain · Claude · GPT · Gemini · Groq · HuggingFace · RAG · Vector search · OCR · Computer vision

**Frontend**<br>
Next.js 14-16 · React 19 · TypeScript · Tailwind v4 · shadcn/ui · Radix · Base UI · TanStack Query/Table · Zustand · Recharts · D3 · Framer Motion · GSAP · Three.js / R3F · TipTap · Vite · i18n & RTL

**Backend**<br>
Node.js · Express · FastAPI · Python · Server Actions · REST · OpenAPI · Microservices · Modular monoliths · Kafka + Avro · BullMQ · Multi-tenant SaaS

**Mobile**<br>
React Native · Expo · expo-router · Offline-first sync · Push notifications · Biometrics · Maps · Reanimated

**Data**<br>
PostgreSQL · Prisma · Drizzle · SQLAlchemy · MongoDB · Redis · Upstash · Elasticsearch · Supabase · ChromaDB · SQLite

**DevOps & QA**<br>
Docker · Kubernetes (HPA, PDB) · Prometheus · GitHub Actions · Vercel · Coolify · Playwright · Vitest · Jest · axe-core · Lighthouse CI

**Security**<br>
Auth.js v5 · JWT/JWKS · TOTP 2FA · RBAC · bcrypt · Rate limiting · Audit logging · Cybersecurity audits · Network hardening

</td>
<td width="50%" valign="top">

### `◆` Leadership & Operations

**General management**<br>
Strategic planning · P&L ownership · OKR setting · Board reporting · Governance frameworks · Multi-department oversight · Budget management · Crisis management

**People & HR**<br>
Talent acquisition · Technical recruitment · HR strategy · Organizational development · Performance management · Compensation & benefits · L&D · HRIS & payroll · Employee relations · Workforce planning

**Program delivery**<br>
Agile · Scrum · JIRA · Trello · MS Project · Risk management · Stakeholder management · Requirements & specs · 10+ concurrent projects

**Product**<br>
Product strategy · Go-to-market · SaaS · Roadmapping · User research · KPI tracking

**Growth**<br>
B2B sales · Enterprise client acquisition · Pipeline management · Proposal writing · Account management · Partnerships · IT staff augmentation · Digital marketing & SEO · Marketing automation

**Crisis command**<br>
NCOC national COVID-19 response team · 2022 flood relief operations · 350+ personnel commanded

</td>
</tr>
</table>

> **Why the seam matters.** I built an HR ERP because I run HR, so I knew which screens mattered before writing one. I hire engineers because I have been one, which means I can read the code and tell a good candidate from a confident one. I set delivery dates I can defend, because I know what the build actually costs.

---

## Selected work

### 🏢 HRMS Platform `private`

A complete HR and office-management ERP. The system I most wanted to exist, built by the person who runs the department. Three surfaces on one platform: React web client, **React Native mobile app**, Node/Prisma API.

| Module | What's in it |
|---|---|
| **HR** | Employee directory, payroll, attendance, leave, performance reviews, training, timesheets, workforce planning, KPIs, statutory config, loans |
| **AI-assisted ATS** | Job requisitions, bulk CV upload, résumé screening & parsing, public careers page |
| **Admin** | Asset register & lifecycle, inventory, procurement, bills, expenses, petty cash, travel, vendors, contracts |
| **Mobile** | Biometric login, push notifications, geolocation attendance, offline-capable cache |

`Next.js` `React Native / Expo` `TypeScript` `Express` `Prisma` `PostgreSQL` `OpenAI` `Tesseract OCR` `D3 org charts` `Playwright`

### 🏥 Hospital Management System `private`

Twelve clinical and business domains (patient, EHR, appointment, inpatient, lab, radiology, pharmacy, billing, compliance, notification, auth, integration bus) plus four Python AI services for prescription safety, ambient clinical notes, revenue-cycle intelligence and analytics.

It started as a 30+ container microservices topology, one process and one database and one Kafka topic set per domain. I made the call to **consolidate it into a modular monolith** when that shape proved heavier than the problem deserved.

`TypeScript` `Node/Express` `Python/FastAPI` `Kafka + Avro` `PostgreSQL` `Redis` `MongoDB` `Elasticsearch` `Kubernetes (HPA/PDB)` `Prometheus` `GitHub Actions` `OpenAPI`

### 🎓 School Management SaaS `private`

Real multi-tenant SaaS, not a project: tenant isolation, background job processing, S3 document storage, and a LangGraph agent layer. Shipped with a separate Three.js marketing site.

`Next.js 16` `React 19` `Prisma` `PostgreSQL` `Auth.js v5` `Redis + BullMQ` `LangGraph` `S3/MinIO` `Puppeteer` `Docker`

### 🤖 Multi-Agent PM Copilot `private`

An orchestrator plus five specialist agents (Planning, Document Intelligence, Risk Analysis, Meeting Assistant, Communication) behind a **Trust Ledger** that enforces automation tiers at runtime. The interesting part isn't the agents, it's the gate deciding which actions run unsupervised and which need a human.

`Claude SDK` `Groq` `HuggingFace Transformers` `Drizzle ORM` `PostgreSQL` `pdf-parse` `mammoth`

### ✍️ Agentic Content Platform `private`

A Kanban board where every column is an AI agent: Research → Outline → Draft → Fact-Check → SEO → Publish. Each transition is a human approval gate you configure. LangGraph pipeline driving Claude, BullMQ worker, connectors to WordPress, Ghost, Webflow and Shopify.

`LangGraph + checkpointing` `Claude SDK` `Supabase` `BullMQ` `Upstash Redis` `TipTap`

### 🌾 [ZamindarAI](https://github.com/Mike12alpha/zamindarai) `open source`

An AI guardian for Pakistani smallholder farmers, built for the **HEC Generative AI Hackathon, Cohort 3**. Four agents in English and **proper Urdu script** with full RTL. Not Roman Urdu, which is what most tools settle for and what most farmers can't comfortably read.

**CropDoctor** → vision diagnosis · **PriceOracle** → live mandi scraping · **SoilAdvisor** → RAG knowledge base · **DealGuardian** → PDF contracts with QR verification

`Next.js 16` `FastAPI` `Gemini 1.5` `ChromaDB` `RAG` `i18n / RTL`

### 🎯 [Lead Generation Suite](https://github.com/Mike12alpha/uk-sme-tech-auditor) `part open source`

I run IT staff augmentation, so I needed pipeline. Rather than buy a list, I built the machinery: three Apify Actors plus a Python swarm of 11 agents (one orchestrator, ten workers) turning an ICP into CRM-ready, deduplicated, quality-audited leads.

`Apify + Crawlee` `Playwright` `Python` `Groq` `MongoDB` `Docker`

---

## Also shipped

| Project | What it is | Stack |
|---|---|---|
| **Unit Property Management** | Asset accountability with a three-role approval workflow, barcode/QR scanning, PIN verification | Next.js 16 · Prisma · Postgres · Docker |
| **Corporate Web Platform** | Two production marketing sites with headless CMS, 3D motion, a11y and perf gates in CI | Next.js · Sanity · GSAP · Three.js · axe-core |
| **Staff Attendance System** | Attendance tracking with a Python API behind a React front end | FastAPI · SQLAlchemy · Next.js |
| **Financial Analysis Dashboard** | Internal financial reporting, URL-synced filters, command palette | Next.js · Recharts · nuqs |
| **Media Toolkit** | Video downloader, URL shortener, QR codes, click analytics, self-hosted | Next.js 14 · Docker · Coolify |
| **Consultancy Web Platform** | Concept and production sites for a software consultancy | Next.js · GSAP · Lenis |
| **3D Portfolio Build** | Interactive WebGL portfolio delivered for a client | React Three Fiber · Three.js · Sanity |
| **Internship Curriculum** | Full-stack assessment project written for the interns I onboard | React · Express · MongoDB |

---

## Beyond the code

Four years in uniform taught me the part of this job engineering school does not: how to decide with incomplete information, at pace, when it actually matters. I was picked for Pakistan's national COVID-19 crisis team as one of very few junior officers chosen from a 350-strong command, and led flood relief operations in 2022. Fifteen-plus cybersecurity audits across a 2,000-user network, zero reported breaches in two years.

That is still how I run delivery.

---

<div align="center">

**17+ certifications** across Generative AI · AI agents · Product · Program management · HR · Digital marketing · Health & safety

**Open to** Head of Engineering / GM / Program Director roles · AI product collaborations · IT staff augmentation partnerships

[Portfolio](https://mike12alpha.github.io) · [LinkedIn](https://www.linkedin.com/in/mubashir-hussain-a222bb271/) · [mike12alpha@gmail.com](mailto:mike12alpha@gmail.com) · [+92 349 4915301](tel:+923494915301)

</div>

<!--
Deliberately omitted: GitHub stats / streak / trophy cards.
This account was created in Sept 2025 with 3 public repos (most work is private),
so those widgets would render near-empty and undercut everything above.
Add them once there is a real public contribution history to show:

<img src="https://github-readme-stats.vercel.app/api?username=Mike12alpha&show_icons=true&theme=tokyonight&hide_border=true" />
-->
