# Parth Mistry

**Software Consultant** · Ahmedabad, India
Email: parthjmistry@gmail.com | Phone: +91 9722036003, +91 9723194044 | LinkedIn: [bit.ly/PMistryLN](https://bit.ly/PMistryLN)

---

## Summary

Software Consultant with 13+ years of experience designing, building, and scaling enterprise .NET applications across fintech, contract lifecycle management (CLM), insurance, healthcare, and internet marketing domains. Currently at Coherent, working on **Coherent IQ** — an enterprise workflow and controls platform for financial services — and the **Coherent Spark Engine**, which turns Excel workbooks into versioned services exposed as REST APIs.

Deep hands-on expertise in .NET 10 / C#, ASP.NET Core, EF Core, PostgreSQL, SQL Server, Redis, React, TypeScript, and cloud-native delivery on AWS with Kubernetes. Experienced in AI-assisted and agentic engineering: builds and operates multi-agent delivery pipelines (Claude Code subagents, OpenCode orchestration) spanning requirements analysis, planning, implementation, code/security review, testing, and QA handoff. Hands-on with ChatGPT, Claude, Cursor, Devin, and OpenCode since the early days of ChatGPT.

---

## Experience

### Coherent — Software Consultant
**November 2019 – Present**

#### Coherent IQ — Enterprise Workflow & Controls Platform

- Enterprise workflow and controls platform for financial services, running process orchestration, approval chains, attestations, and audit trails across multiple tenants, integrated with the Coherent Spark calculation engine that turns Excel models into APIs.
- Works across a .NET 10 backend (EF Core, PostgreSQL, Redis, per-tenant role-based access control) and React/TypeScript front ends (Vite, Redux Toolkit, Zustand, Tailwind), with Keycloak login, a shared TypeScript SDK, and an Excel add-in built on Office.js with custom Excel functions.
- Delivers on Kubernetes on AWS, deployed with Flux.
- **AI product highlights:** worked on the **Coherent Assistant ("coherent-copilot")**, an AI assistant inside Excel that connects spreadsheets to platform workflows; contributing to the design of a tenant-scoped **MCP gateway for AI agents** so agents can safely trigger platform actions.
- **AI-driven engineering:** delivery runs through a **Claude Code pipeline of specialised subagents** covering Jira ticket analysis, requirements, planning, implementation, multi-angle code and security review, testing, and QA handoff — reducing the time from ticket to pull request.

#### Coherent Spark Engine — Excel-to-Service Calculation Engine

- Turns Excel workbooks into versioned services that run through REST APIs.
- Tech stack: C# / .NET 10, ASP.NET Core Web API, EF Core (SQL Server / PostgreSQL), Redis cache, Keycloak/JWT authentication, FlexCel and OpenXML for Excel file handling, and NLog, Elastic APM, and OpenTelemetry for logging and monitoring.
- Layered architecture — Client API → Manager → Repository/Storage — with pluggable execution processors (JsSheet, ScriptService, Template, Type3) plus background and testbed jobs.
- Core features: Excel upload and validation, single and batch service execution, versioning and releases, execution history and logs, import/export, and generated OpenAPI documentation.
- Supporting features: testbeds (test case generation, runs, result comparison, Excel downloads), file and folder management with permissions, JSONata transforms, PDF/document generation, and usage analytics.
- Delivery: Docker image (Red Hat UBI 9) built with GitHub Actions including Trivy and Sonar scans, pushed to AWS ECR, and deployed to Kubernetes via Helm. Tests use MSTest, xUnit, and Moq.

---

## AI Experience

- **Multi-agent delivery orchestration (OpenCode):** built a multi-agent orchestration setup used across multiple repositories, with role-specialised agents for requirements, planning, backend/frontend implementation, code review, testing, documentation, and DevOps. Includes gated phases, checkpoints, retry limits, feature queues, and progress tracking.
- **Agentic SDLC workflow ("SaaS Factory"):** designed a 21-step AI-agent workflow index covering discovery and requirements, UI/UX design, technical planning, test generation, backend/frontend execution, review, security/database/performance/UX audits, remediation, regression, documentation, and release readiness — with explicit gates, severity rules, and evidence requirements.
- **Prompt engineering for engineering quality:** authored a reusable prompt library for staff-level .NET backend and React/Next.js frontend code reviews, UI/UX audits, data-validation checklists, and design-quality standards.
- **AI product design (warehouse operations):** authored an AI feature roadmap for a warehouse management platform, covering pick-route optimisation, pick-exception intelligence, smart slotting, cycle-count targeting, inventory "truth score", replenishment recommendations, oversell risk guard, natural-language operational queries, embedded AI summaries, and generative listing assistance.
- **AI tooling:** hands-on experience with ChatGPT, Claude, Cursor, Devin, OpenCode, Claude Code subagent pipelines, and MCP-based agent integrations.

---

### Apttus Software Pvt. Ltd. — Software Engineer
**October 2017 – November 2019**

**Contract Life Cycle Management (CLM)** — cloud-based CLM product for mid-office teams supporting document generation, collaborative review, e-signature, clause obligation and risk profiling, and intelligent document import using KIRA, built on the Apttus Intelligent Cloud.

- Worked as an individual contributor backend developer, owning analysis, development, and unit testing of assigned user stories and participating in Agile ceremonies with a remote team.
- Stack: ASP.NET Core, C#, Azure, Docker, Kubernetes, microservices, SQL Server, Web API, Dapper.NET, Entity Framework, Jenkins, and third-party integrations.

---

### Capgemini Technology Services India Ltd. — Senior Software Engineer
**April 2016 – October 2017**

**Cell Processing Application** — protocol builder for a cell-washing device, generating machine commands and programmable instruction XML files from user-defined configurations, with conditional state transitions, device environment setup, and data communication.

- Developed new functionality as an ASP.NET developer in an Agile team; handled impact analysis, unit testing, and documentation of user stories.
- Stack: ASP.NET, C#, AngularJS, SQL Server 2012, MVC, Bootstrap, Web API, WCF, Entity Framework, Enterprise Library, Kendo UI, Sass.

---

### Milestone Internet Marketing Pvt. Ltd. — Software Engineer
**August 2015 – March 2016**

**Unalytix (November 2015 – March 2016)** — web-based analytics tool for aggregated analysis of clients' digital activities and web presence across social media and online advertising; extracted and aggregated data from multiple APIs for reporting.
Stack: ASP.NET, C#, AngularJS, SQL Server 2012, MVC, Bootstrap, Web API, Dapper.NET, SSO.

**Hub (August 2015 – November 2015)** — SSO application providing authentication for all company products for internal and external users; contributed to the AngularJS-based UI.
Stack: ASP.NET, C#, AngularJS, SQL Server 2012, MVC, Bootstrap, Web API, Dapper.NET, SSO, OneLogin.

---

### Synoverge Technologies Pvt. Ltd., Ahmedabad — Software Engineer
**April 2013 – July 2015**

- **FactorPrep (Jan – Jul 2015):** web-based athlete exercise and assessment program with scheduling, team, and athlete management; improved application performance and guided remote team members on efficient coding. Stack: ASP.NET, C#, jQuery, SQL Server 2008, Bootstrap, WCF, Enterprise Library.
- **iForms (Sep 2014 – Jan 2015):** cloud-based form builder to create, preview, publish, and share drag-and-drop forms with template support. Stack: ASP.NET, C#, MVC, jQuery, SQL Server 2008, Crystal Reports, Bootstrap, WCF, Azure.
- **Sample Architecture (Jun – Sep 2014):** reusable base architecture with a pluggable library — Windows Task Scheduler, OpenXML Excel reader/writer, caching, authentication/authorization, exception handling, and localization. Stack: ASP.NET, C#, MVC 4, SQL Server 2008, Crystal Reports, WCF, AppFabric Cache.
- **OSE – One Service Estimator (Apr – May 2014):** estimation tool for resource and effort required to upgrade legacy systems, with an Excel Task Pane application and modular WCF/Web API architecture with caching. Stack: ASP.NET, C#, MVC 4, jQuery, Knockout.js, SQL Server 2008, SSRS, Web API, WCF, Entity Framework, AutoMapper, MEF.
- **ELEAP – Extended Lean Energy Acceleration Platform (Feb – Apr 2014):** energy-consumption analytics tool with Excel uploads, dynamic reports, Highcharts dashboards, and Google Maps visualisations. Stack: ASP.NET, C#, MVC 4, jQuery, SQL Server 2008, Crystal Reports, Bootstrap, WCF, Highcharts, Google Maps API.
- **PSC Assistant – Professional Service Contract Assistant (Apr 2013 – Jan 2014):** financial application for estimating resources and effort on service-oriented contracts, integrated with Salesforce CRM, with multi-language support, custom workflows, and Crystal Reports. Stack: ASP.NET 4.5, C#, MVC 4, jQuery, SQL Server 2008, Crystal Reports, Bootstrap, WCF, Salesforce.

---

## Technical Skills

| Area | Skills |
|---|---|
| Languages | C#, TypeScript, JavaScript, SQL, HTML, JSON, XML |
| Backend | .NET 10, ASP.NET Core, Web API, MVC, WCF, EF Core, Dapper.NET, microservices |
| Frontend | React, TypeScript, Vite, Redux Toolkit, Zustand, Tailwind, Angular, AngularJS, jQuery, Bootstrap |
| Data & Cache | PostgreSQL, SQL Server, MySQL, Redis |
| Excel & Documents | Office.js add-ins, custom Excel functions, FlexCel, OpenXML, JSONata, PDF/document generation, Crystal Reports |
| Auth & Identity | Keycloak, JWT, SSO, multi-tenant role-based access control |
| Cloud & DevOps | AWS (ECR), Azure, Kubernetes, Docker, Helm, Flux, GitHub Actions, Jenkins, SonarQube, Trivy |
| Observability | NLog, Elastic APM, OpenTelemetry |
| Testing | MSTest, xUnit, Moq |
| AI & Agents | Coherent Assistant ("coherent-copilot"), MCP gateway design, Claude Code subagent pipelines, OpenCode multi-agent orchestration, prompt engineering for code review and UI/UX audits |
| Version Control | Git, TFS |

---

## Education

- **M.Sc. IT** — K S School of Business Management, Gujarat University, Ahmedabad · March 2013 · 66.78%
- **B.Sc. IT** — K S School of Business Management, Gujarat University, Ahmedabad · March 2011 · 69.04%

---

## Certifications & Achievements

- Cleared Exam 98-367: Microsoft Security Fundamentals
- Event Mentor — Hack IT Competition, TechnoMantra 2013 (K S School of Business Management)
- Event Mentor — HackBook Competition, TechnoMantra 2012
- Runner-up Award — Logo Design Competition, TechnoMantra 2011
- Team Member Award — Process Excellence Project 2013–14 (OSE), Synoverge Technologies Pvt. Ltd.
