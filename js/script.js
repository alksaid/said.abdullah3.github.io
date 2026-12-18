/**
 * Portfolio Data — Edit all content from this single object.
 * Replace placeholder values with your real information.
 */
const portfolioData = {
  personal: {
    name: "Said Abdullah",
    role: "Software Engineer",
    tagline: "Go, MongoDB, React · Malang",
    headline: "10+ years on analytics, MIS, and reporting systems.",
    heroIntro:
      "I build that software mostly in Go, MongoDB, and React. Based in Malang. Open to full-stack or backend-heavy roles.",
    locationShort: "Malang, Indonesia",
    aboutSnippet:
      "Recent work is Go, MongoDB, and React. Older screens I maintained used Knockout and Kendo. When a feature needed Python, it stayed behind the same API—Ask EPM on JK Lakshmi Cement works that way.",
    bio: "I build production web systems for analytics, MIS, data quality, and reporting. I still want that code to be easy to change six months later. The day-to-day work is APIs, MongoDB, React front ends, and the fixes that keep client systems stable for banks, manufacturers, and operations teams. From September 2020 to September 2026 I was a software engineer at EACIIT, remote, including primary responsibility for reusable User Management, User Analytics, and Chat products. Before that: PT Wiyasa Teknologi Nusantara (Go, React, Vue, Knockout), a short stint at PT KANO, primary developer work at PT Epson Batam (C#/ASP.NET), and a first role at CV Software Indonesia in Malang.",
    metaDescription:
      "Said Abdullah — Software Engineer in Malang. 10+ years on client web applications, mostly Go, MongoDB, and React, for analytics, MIS, data quality, and reporting.",
    location: "Malang, East Java, Indonesia",
    email: "said.abdullah3@gmail.com",
    phone: "+62 852 3022 6810",
    phoneHref: "tel:+6285230226810",
    github: "[GITHUB URL]",
    linkedin: "https://www.linkedin.com/in/said-abdullah-595045105",
    resume: "./assets/documents/resume.html",
    // Public site, no trailing slash. Used for the canonical URL and social image.
    siteUrl: "http://said-abdullah.my.id",
    // Ganti file di assets/images/ (mis. profile.jpg) lalu sesuaikan path di bawah
    profileImage: "./assets/images/me.jpeg",
    logoInitial: "S"
  },

  skills: {
    daily: {
      title: "Day-to-day",
      items: ["Go", "MongoDB", "React", "JavaScript", "REST & WebSocket APIs", "Git", "Production support"]
    },
    data: {
      title: "Data & platforms",
      items: ["Apache Drill", "Apache Hive", "Solr (Melon, TBC / TBOMS)", "MySQL", "PostgreSQL", "SQL Server (Epson)", "Docker", "Nginx", "DolphinScheduler"]
    },
    also: {
      title: "Also in my toolkit",
      items: ["Python", "FastAPI", "LangGraph", "AWS Bedrock", "ZeroMQ", "Webhooks", "C# / ASP.NET", "Vue", "Knockout / Kendo UI", "Node.js", "PHP", "Java"]
    }
  },

  experience: [
    {
      title: "Software Engineer",
      company: "EACIIT",
      location: "Remote",
      duration: "Sep 2020 – Sep 2026",
      description:
        "Full-stack work on Go, MongoDB, and React client products: analytics, MIS, data quality, and reporting. On many projects I developed a substantial share of the modules, with the rest of the team.",
      achievements: [
        "Built sales-planning screens, a data browser, APIs, and cached MongoDB aggregations for JK Lakshmi Cement, including ESF forecast runs (simple exponential smoothing with MAPE-based alpha optimization and business-rule adjustments), so sales planning and dealer dashboards could run in the application",
        "Integrated Ask EPM language queries from the Go API with a Python service (FastAPI, LangGraph, AWS Bedrock)",
        "Built and supported Healthium Optimus (HML): ingestion, validation, multi-entity reconciliation, receivables, and CEO/CFO/CXO reporting, through development, UAT, and production",
        "Collaborated with the team on the SmartDQ design and built the services and UI for profiling, data-quality rules, and scheduled checks on Hive through Apache Drill, replacing ad-hoc SQL and spreadsheet checks",
        "Built and maintained Standard Chartered’s Data Mapping Tool with the SCB-DMT team, including source-to-target mapping, Informatica export, and unit tests, through versioned releases including v1.0.3",
        "Developed AMALIA search and ownership views, and tuned MongoDB indexing and lazy-loaded charts so lookups on multi-million-record collections stayed usable",
        "Maintained the Al Mansoori Directional Drilling Services (DDS) Reporter and kept field reporting consistent across releases. Contributed to TBC / TBOMS (Solr search) and RIDE",
        "Served as primary person in charge of reusable User Management, User Analytics, and Chat. Integrated them into multiple projects, fixed defects, and coordinated changes so existing integrations kept working. A shared file-upload module was also integrated into more than one product",
        "Reviewed code, tested implementations, refactored modules, optimized database queries, wrote technical documentation, and monitored production systems"
      ],
      technologies: ["Go", "MongoDB", "Solr", "React", "Python", "FastAPI", "LangGraph", "AWS Bedrock", "REST APIs", "WebSocket", "JavaScript"]
    },
    {
      title: "Software Engineer",
      company: "PT KANO",
      location: "Surabaya, East Java, Indonesia",
      duration: "Apr 2020 – Aug 2020",
      description: "Full-stack work on an active delivery team.",
      achievements: [
        "Built features with Go, MongoDB, React, and C# alongside the rest of the team."
      ],
      technologies: ["Go", "MongoDB", "React", "C#", "JavaScript"]
    },
    {
      title: "Software Engineer",
      company: "PT Wiyasa Teknologi Nusantara",
      location: "Surabaya, East Java, Indonesia",
      duration: "Feb 2016 – Mar 2020",
      description: "Client projects: REST APIs, Go backends, React, Vue, and Knockout front ends, MongoDB, and maintenance.",
      achievements: [
        "Delivered client modules for Melon (Solr search), Ostro Contract Management, Nagarjuna Fertilizers, and SCB Pay",
        "Built and maintained REST APIs, frontend modules, and the workflows between them",
        "Troubleshot production issues after go-live and delivered follow-on features"
      ],
      technologies: ["Go", "MongoDB", "Solr", "React", "Vue", "Knockout.js", "JavaScript", "REST APIs"]
    },
    {
      title: "Staff Programmer",
      company: "PT Epson Batam",
      location: "Batam, Kepulauan Riau, Indonesia",
      duration: "Aug 2013 – Nov 2015",
      description: "Primary developer in the System Division for web and mobile enterprise applications, working with the team. SQL Server was the database on this work.",
      achievements: [
        "Developed, maintained, and improved ELOBBY, GAPURO System Web and Mobile, and SWA Analysis",
        "Fixed defects and improved existing application code",
        "Validated releases through System Integration Testing and User Acceptance Testing in the field"
      ],
      technologies: ["JavaScript", "HTML5", "CSS", "C#", "ASP.NET MVC", "PHP", "SQL Server"]
    },
    {
      title: "Programmer",
      company: "CV Software Indonesia",
      location: "Malang, East Java, Indonesia",
      duration: "Apr 2011 – Oct 2011",
      description: "Entry-level software development.",
      achievements: [
        "Developed application features with Java, PHP, JavaScript, and MySQL",
        "Taught and trained students who wanted to graduate in several data mining topics, using Python libraries"
      ],
      technologies: ["Java", "PHP", "JavaScript", "MySQL", "Python"]
    }
  ],

  education: [
    {
      institution: "STMIK PPKIA Pradnya Paramita",
      degree: "Bachelor's degree (S.Kom)",
      major: "Information Technology",
      location: "Malang, East Java, Indonesia",
      year: "2006 – 2010",
      gpa: "3.11 / 4.00",
      notes: [
        "Thesis: Academic information system for STMIK PPKIA Pradnya Paramita, built with Java 2 Platform, Micro Edition (J2ME) for use on a mobile phone.",
        "Special programming assignment: WAP-based course registration system (KRS) for STMIK PPKIA Pradnya Paramita."
      ]
    },
    {
      institution: "SMK Telkom Darul Ulum",
      degree: "Vocational high school",
      major: "",
      location: "Jombang, East Java, Indonesia",
      year: "2003 – 2006",
      gpa: "",
      notes: [
        "Industrial internship at TELKOM Indonesia, Tuban telephone branch (Kancatel).",
        "Final project: School information website for SMA Negeri 1 Jombang."
      ]
    }
  ],

  projects: [
    {
      id: "jklc-sales-dealer-analytics",
      featured: true,
      org: "EACIIT",
      name: "JKLC Sales & Dealer Analytics Platform",
      category: "fullstack",
      categoryLabel: "Fullstack",
      description: "Sales and dealer analytics for JK Lakshmi Cement—forecasting, KPIs, dashboards, data pipelines, plus a language-based query feature (“Ask EPM”).",
      problem: "Sales and dealer teams were juggling spreadsheets and one-off reports for targets, forecasts, and KPIs.",
      solution: "Go (Gin), MongoDB, and React for sales planning, KPI dashboards, and data pipelines. Batch CLIs and schedulers handle ingestion. ESF forecasts (simple exponential smoothing with MAPE-based alpha optimization and business-rule adjustments) run in that pipeline and the UI shows the results. Ask EPM (language queries) calls a Python service (LangGraph, Bedrock) through the main API.",
      role: "Software Engineer — sales planning screens, data browser, APIs, MongoDB aggregations, caching, ESF forecast runs, and wiring the Python query service.",
      technologies: [
        "Go",
        "Gin",
        "MongoDB",
        "React",
        "Vite",
        "Material UI",
        "Python",
        "FastAPI",
        "AWS Bedrock",
        "LangGraph",
        "REST APIs",
        "WebSocket",
        "JWT"
      ],
      features: [
        "Sales planning and forecasting: simulations, ESF model runs, and forecast insights. I ran the ESF models and put the results on the screens",
        "AO (Account Owner) performance vs target, escalations, and root-cause analysis",
        "Executive KPI dashboards and dealer analysis (shortfall, issues, reconciliation)",
        "Data browser for sales exploration and export",
        "Data staging, validation, and spreadsheet upload pipelines",
        "User management with roles, rights, and data access control (DAC)",
        "In-app notifications, chat integration, and scheduled alerts",
        "Initiatives & improvement tracking (growth, degrowth, functional kanban, cost-savings register)",
        "Wholesale price (WSP) trend analysis",
        "Natural-language BI search (“Ask EPM”) via authenticated proxy to AI services"
      ],
      challenges: [
        "Heavy MongoDB aggregations with central and precomputed caching for responsive UI",
        "Many business domains (forecasting, dealers, logistics, initiatives) in one modular monolith",
        "Coordinating Go services, schedulers, ingestion CLIs, and Python AI microservices",
        "Role- and geography-scoped data access across large dealer hierarchies",
        "Evolving reporting and email workflows (AO performance, validation, logistics SLA)"
      ],
      results: "In use for sales planning, dealer ops, and leadership dashboards (JK Lakshmi Cement).",
      github: "#",
      liveDemo: "#",
      image: "./assets/images/project-jklc.svg"
    },
    {
      id: "healthium-optimus-mis",
      featured: true,
      org: "EACIIT",
      name: "Healthium Optimus (HML)",
      category: "fullstack",
      categoryLabel: "Fullstack",
      description: "MIS for Healthium Medtech: financial reporting, ingestion, reconciliation, receivables, and CEO/CFO/CXO dashboards in one web app.",
      problem: "Finance and operations were ingesting SAP and trial-balance data, checking mappings, and reconciling multi-entity sales (HML+, UK, intercompany) in spreadsheets and separate tools.",
      solution: "Go REST services, MongoDB, and a React (Vite, Material UI) UI for data management, validation, Group MIS, reconciliation, receivables, ESF planning (simple exponential smoothing with MAPE-based alpha optimization and business-rule adjustments), and role-based access. Deployed through dev, UAT, and production.",
      role: "Software Engineer — full-stack development, backend services, frontend modules, data workflows, and production support.",
      technologies: [
        "Go",
        "Gin",
        "MongoDB",
        "React",
        "Vite",
        "Material UI",
        "Highcharts",
        "REST APIs",
        "AWS S3",
        "SFTP"
      ],
      features: [
        "Data management: PL/TB/AR/MIS file uploads and mapping tables",
        "Automated data validation and control sheets",
        "Financial reconciliation (monthly sales, balance sheet)",
        "Group MIS: income statement, balance sheet, cash flow",
        "Receivables: aging reports, DSO, customer analysis",
        "CEO / CFO / CXO dashboards",
        "Planning & forecasting (ESF)",
        "User management, ACL, and module permissions"
      ],
      challenges: [
        "Complex multi-entity finance rules and reconciliation logic",
        "Large-volume file ingestion and validation pipelines",
        "Keeping long-lived production data and UI modules consistent across releases"
      ],
      results: "In production for Healthium’s MIS and executive reporting, with UAT releases and MongoDB backup and restore.",
      github: "#",
      liveDemo: "#",
      image: "./assets/images/project-healthium-optimus.svg"
    },
    {
      id: "tbc-tboms",
      featured: true,
      org: "EACIIT",
      name: "TBC / TBOMS — True Buddy Operations Management System",
      category: "fullstack",
      categoryLabel: "Fullstack",
      description:
        "Investigation and case-management system for TBC: pre-investigation work, several intelligence databases, reporting, mobile access, and Solr search.",
      problem:
        "Investigation teams needed one place for the case, the data sources, the write-up, and the report.",
      solution:
        "Go API split into domain modules (cases, access, notifications, and the data services), with long polling for updates. React for dashboards and editors, Node services for PDF export and scraping, optional Python for documents, plus a PWA and an Android shell. Search on TBC used Solr.",
      role:
        "Software Engineer — backend services, frontend modules, integrations, production support.",
      technologies: [
        "Go",
        "Gin",
        "MongoDB",
        "Solr",
        "React",
        "Material UI",
        "REST APIs",
        "WebSockets",
        "Long polling",
        "Node.js",
        "TypeScript",
        "Python",
        "Mapbox GL",
        "D3.js",
        "Docker",
        "PWA",
        "React Native (Android)"
      ],
      features: [
        "Case management — setup, administration, templates, archived cases, geolocation dashboard",
        "Investigating databases — GST, CIBIL, MCA, ECI, keyword search, TB-OM offender/network views",
        "Pre-investigation — proposal management with document/PDF workflows",
        "User management, ACL, notifications, and administration (scheduler, file access)",
        "Auxiliary services — PDF generation and targeted web scraping",
        "Mobile — PWA daily updates and native Android shell"
      ],
      challenges: [
        "Orchestrating many domain modules and external data integrations behind consistent APIs",
        "Balancing rich UI (maps, network graphs, report editors) with performance and maintainability",
        "Operating a multi-runtime stack (Go, Node, Python) in production with Docker/PM2-style deployment"
      ],
      results:
        "In production for investigation and case work on web and mobile.",
      github: "#",
      liveDemo: "#",
      image: "./assets/images/project-tboms.svg"
    },
    {
      id: "smart-dq-platform",
      featured: true,
      org: "EACIIT",
      name: "SmartDQ — Data Quality Platform",
      category: "fullstack",
      categoryLabel: "Fullstack",
      description:
        "Data quality platform for writing, profiling, running, and watching DQ rules on large analytical datasets. Several Go services and a React UI.",
      problem:
        "The client needed one place for data quality on Hive and other analytical sources: metadata, validation rules, scheduled checks, failures, and remediation. Before that it was ad-hoc SQL and spreadsheets.",
      solution:
        "Collaborated with the team on the design and built the services and the UI: metadata and rules, profiling, the rule runner, issue tracking, and user/ACL. Queries go through Apache Drill. Configuration and results sit in MongoDB. Scheduled checks replaced ad-hoc SQL and spreadsheets.",
      role:
        "Software Engineer — backend microservices (Go), API design, data integration (Drill/Hive/MongoDB), frontend features (React), deployment support, and production troubleshooting.",
      technologies: [
        "Go",
        "Gin",
        "MongoDB",
        "React",
        "Redux",
        "Material UI",
        "Apache Drill",
        "Apache Hive",
        "REST APIs",
        "Nginx",
        "DolphinScheduler"
      ],
      features: [
        "Metadata catalog and dataset configuration",
        "Data profiling and quality dashboards",
        "Configurable DQ rules (null/empty, uniqueness, regex, enum, range, date format, and more)",
        "Scheduled rule execution and result export (Excel/CSV)",
        "Issue management with action plans",
        "Role-based access via integrated user management"
      ],
      challenges: [
        "Federated queries and performance across Drill, Hive, and MongoDB",
        "Operating multiple backend services reliably in production",
        "Evolving rule types and scheduling without breaking existing workflows",
        "Aligning UI workflows with complex DQ domain logic"
      ],
      results:
        "Running in production on Linux under systemd, with scheduled checks.",
      github: "#",
      liveDemo: "#",
      image: "./assets/images/project-smartdq.svg"
    },
    {
      id: "scb-data-mapping-tool",
      featured: true,
      org: "EACIIT",
      name: "SCB Data Mapping Tool (DMT)",
      category: "fullstack",
      categoryLabel: "Fullstack",
      description: "Data-mapping tool for Standard Chartered: metadata, source-to-target mapping, and export toward Informatica.",
      problem: "The bank needed one tool to define data objects, keep mappings across source systems, see the gaps, and export mapping files the same way each time for the integration teams.",
      solution: "Go backend and a Knockout/Kendo UI. Role-based access, CRUD for masters and mappings, gap analysis, bulk import/export (including Informatica), General Master for metadata that changes, and JSON logs for operations.",
      role: "Software Engineer — Go backend and the Knockout/Kendo UI, feature work, unit tests, maintenance, and production support, with the SCB-DMT team.",
      technologies: [
        "Go",
        "MongoDB",
        "Kendo UI",
        "Knockout.js",
        "Bootstrap",
        "D3.js",
        "REST APIs",
        "JavaScript",
        "LDAP/ACL"
      ],
      features: [
        "Visualization, statistics, and gap analysis dashboards",
        "Object definition, data processing rules, and source-to-target mapping",
        "Project, general, database, and source-system master data",
        "Single and bulk import/export (including export to Informatica)",
        "Authentication, groups/roles, and menu-based access control",
        "Server and admin logging with JSON logs for third-party integration",
        "Auto database setup, semver versioning, and unit tests with isolated simulation"
      ],
      challenges: [
        "Modeling flexible, meta-driven data structures for evolving bank standards",
        "Keeping a large mapping UI performant and maintainable (Kendo/Knockout)",
        "Ensuring reliable bulk operations and export pipelines for ETL consumers",
        "Operating a long-lived enterprise app with CI, coverage, and DB versioning"
      ],
      results: "In production, with semver releases (v1.0.3 among them) and CI coverage. Maintained with the SCB-DMT team.",
      github: "#",
      liveDemo: "#",
      image: "./assets/images/project-scb-dmt.svg"
    },      
    {
      id: "amalia-aml-platform",
      featured: true,
      org: "EACIIT",
      name: "AMALIA — Anti-Money Laundering Platform",
      category: "fullstack",
      categoryLabel: "Fullstack",
      description: "AML investigation app (v1): company and officer search, ownership networks, and the case workflow around them.",
      problem: "Compliance teams needed search across large corporate registries, ownership and officer networks, duplicate entities resolved, and a place to run the investigation. Query time on the big collections had to stay acceptable.",
      solution: "Go web app with REST APIs and a browser UI. Separate pipelines load, transform, and merge OpenCorporates-style and BvD registry data into MongoDB. Single Search and Nexus, lazy-loaded D3 network charts, a data browser, entity resolution, investigations, risk scoring, and role-based access.",
      role: "Software Engineer — full-stack development, MongoDB search and indexing strategy, API design, data pipeline integration, performance tuning (timeouts, lazy loading), and ongoing feature work.",
      technologies: [
        "Go",
        "MongoDB",
        "REST APIs",
        "JavaScript",
        "Knockout.js",
        "D3.js",
        "LDAP",
        "AWS S3",
        "Excel import/export",
        "Cobra CLI"
      ],
      features: [
        "Multi-source single search (companies & officers)",
        "Nexus / network relationship visualization with lazy loading",
        "Data browser with advanced filters",
        "Entity resolution across data sources",
        "Investigation workflows and case management",
        "Risk scoring and typology / flow modules",
        "Bulk data ingest, transform, and merge pipelines",
        "User and role management with ACL"
      ],
      challenges: [
        "Search accuracy vs. performance on multi-million-record MongoDB collections",
        "Designing distinct search strategies for short vs. long query terms and red-alert precision",
        "Loading deep relationship graphs without blocking the UI (level-based lazy APIs)",
        "Orchestrating long-running ETL from raw CSV through source to application databases"
      ],
      results: "Used for AML search and investigations. The parts I kept working were MongoDB indexing, search on multi-million-record collections, and lazy-loaded network charts.",
      github: "#",
      liveDemo: "#",
      image: "./assets/images/project-amalia-aml.svg"
    },
    {
      id: "al-mansoori-dds-reporter",
      featured: true,
      org: "EACIIT",
      name: "Al Mansoori Directional Drilling Services (DDS) Reporter",
      category: "fullstack",
      categoryLabel: "Fullstack",
      description:
        "Directional Drilling Services (DDS) reporting: daily and MWD reports, dashboards, assets, jobs, logistics, and the modules around them. A long-lived production system.",
      problem:
        "Operations teams needed one system for drilling and field data, the reports, and the assets, jobs, logistics, and compliance work that sat around them.",
      solution:
        "Go services with role-based access, MongoDB, and Knockout/Kendo screens for reporting, dashboards, master data, and the operational modules. Excel/CSV batch utilities where ingestion needed them.",
      role:
        "Software Engineer — full-stack development, feature delivery, production maintenance, and troubleshooting across backend APIs, data models, and frontend reporting screens.",
      technologies: [
        "Go",
        "MongoDB",
        "Knockout.js",
        "Kendo UI",
        "JavaScript",
        "REST-style web controllers",
        "Excel/CSV tooling"
      ],
      features: [
        "Drilling daily reports and MWD-related reporting workflows",
        "Operational dashboards and analytics-oriented reporting",
        "Asset, component, and register management",
        "Job and operation management",
        "Logistics (shipments, equipment receive/send)",
        "HSEQ and non-conformance reporting",
        "Data master, finance, and timesheet modules",
        "Data health check, import/export, and role-based access control"
      ],
      challenges: [
        "Breadth of domain modules in a single long-lived codebase",
        "Evolving reporting and operational requirements over years",
        "Keeping data consistency and reliability across MongoDB-backed workflows and UI layers"
      ],
      results:
        "In production for field reporting, assets, jobs, and logistics. My work was features, fixes, and keeping the data workflows consistent across releases.",
      github: "#",
      liveDemo: "#",
      image: "./assets/images/project-1.svg"
    },
    {
      id: "ride-petroanalytica",
      org: "EACIIT",
      name: "RIDE (PetroAnalytica)",
      category: "fullstack",
      categoryLabel: "Fullstack",
      description: "Analytics application on the PetroAnalytica line. I worked on the backend, data integration, and frontend modules.",
      problem: "Analytics workflows on the PetroAnalytica line needed to be delivered inside the application.",
      solution: "Contributed backend services, data integration, and React modules in Go and MongoDB.",
      role: "Software Engineer — development, integration, and follow-on changes.",
      technologies: ["Go", "MongoDB", "React", "REST APIs", "JavaScript"],
      features: ["Analytics workflows in the app", "Backend APIs", "Frontend modules"],
      challenges: ["Analytics data flows that kept changing with the product"],
      results: "Stayed part of the PetroAnalytica line during the time I was on the product.",
      github: "#",
      liveDemo: "#",
      image: "./assets/images/project-3.svg"
    },
    {
      id: "product-suite",
      org: "EACIIT",
      name: "Product Suite — User Mgmt, Analytics & Chat",
      category: "fullstack",
      categoryLabel: "Fullstack",
      description: "Reusable User Management, User Analytics, and Chat products, integrated into multiple projects.",
      problem: "The products needed shared user admin, usage analytics, and chat that could be reused across projects.",
      solution: "Implemented and maintained Go, MongoDB, and React modules, and integrated them into the projects that used them. The chat used WebSockets and ZeroMQ. Improvements were coordinated with the team so existing integrations kept working.",
      role: "Primary person in charge of User Management, User Analytics, and Chat: implementation, integration into multiple projects, maintenance, defect fixes, and changes coordinated with the team so existing integrations kept working.",
      technologies: ["Go", "MongoDB", "React", "REST APIs", "WebSocket", "ZeroMQ"],
      features: ["User management", "Usage analytics", "Chat (WebSocket and ZeroMQ)"],
      challenges: ["Making the same modules fit more than one product", "Changing a shared product without breaking projects that already use it", "Auth, analytics, and real-time chat in one place"],
      results: "Integrated into multiple projects. Changes were coordinated with the team so existing integrations kept working.",
      github: "#",
      liveDemo: "#",
      image: "./assets/images/project-1.svg"
    },
    {
      id: "nagarjuna-fertilizers",
      org: "Wiyasa · 2017–2018",
      name: "Nagarjuna Fertilizers",
      category: "fullstack",
      categoryLabel: "Fullstack",
      description: "Web application for Nagarjuna Fertilizers, while I was at Wiyasa (2017–2018).",
      problem: "Nagarjuna Fertilizers needed operational workflows in a web application.",
      solution: "Contributed the Go services, the frontend, and the integration between them.",
      role: "Software Engineer at Wiyasa — implementation and delivery through 2017–2018.",
      technologies: ["Go", "MongoDB", "JavaScript", "REST APIs"],
      features: ["Backend services", "Frontend modules", "Integration between the two"],
      challenges: ["Fitting the work into the client timeline"],
      results: "Delivered in the 2017–2018 engagement.",
      github: "#",
      liveDemo: "#",
      image: "./assets/images/project-2.svg"
    },
    {
      id: "gapuro-system",
      org: "Epson Batam · 2014–2015",
      name: "GAPURO System Web & Mobile",
      category: "fullstack",
      categoryLabel: "Fullstack",
      description: "Web and mobile system for GAPURO operations, 2014–2015, while I was at Epson Batam.",
      problem: "GAPURO operations needed to run on both web and mobile.",
      solution: "Developed, maintained, and improved the web screens, the mobile side, and the ASP.NET services, with the team.",
      role: "Primary developer in the System Division — developed, maintained, and improved the web and mobile application with the team, including System Integration Testing and User Acceptance Testing in the field.",
      technologies: ["JavaScript", "HTML5", "CSS", "C#", "ASP.NET MVC"],
      features: ["Web modules", "Mobile support", "Operational workflows used by both"],
      challenges: ["Keeping web and mobile on the same workflows"],
      results: "Shipped during my time at PT Epson Batam.",
      github: "#",
      liveDemo: "#",
      image: "./assets/images/project-3.svg"
    }
  ],

  services: [
    {
      title: "Full-Stack Web Apps",
      description: "Go backends, React UIs, MongoDB—features through to production support.",
      icon: "globe"
    },
    {
      title: "APIs & Data Layers",
      description: "REST, WebSockets, aggregations, caching, and integrations that have to stay up.",
      icon: "code"
    },
    {
      title: "React Frontends",
      description: "SPAs and older Knockout/Kendo screens on the same products.",
      icon: "layout"
    },
    {
      title: "Python When Needed",
      description: "ML study plus in-app features such as language-based queries, kept behind the same auth as the Go API.",
      icon: "spark"
    },
    {
      title: "Maintenance & Performance",
      description: "Debugging, tuning, and extending systems that are already live.",
      icon: "zap"
    }
  ]
};




/* Unused. The page is driven by js/_runtime.js. */
function retiredRenderProjects() {
  const container = document.getElementById("projects-grid-retired");
  if (!container) return;

  const featured = portfolioData.projects.filter((p) => p.featured);
  const other = portfolioData.projects.filter((p) => !p.featured);

  const featuredHtml = featured
    .map((project) => {
      const techLine = project.technologies.slice(0, 8).join(", ");
      const outcome = projectOutcome(project);

      return `
      <article class="project-entry" data-project-id="${project.id}" tabindex="0" role="button" aria-label="Read about ${project.name}">
        <div class="project-entry__media">
          <img src="${project.image}" alt="" class="project-entry__image" loading="lazy" width="480" height="300">
        </div>
        <div class="project-entry__body">
          <h3 class="project-entry__title">${project.name}</h3>
          <p class="project-entry__outcome">${outcome}</p>
          <p class="project-entry__meta">${techLine}</p>
          <span class="project-entry__more">Read notes</span>
        </div>
      </article>`;
    })
    .join("");

  const otherHtml =
    other.length > 0
      ? `
      <div class="project-more">
        <h3 class="project-more__title">Other client &amp; platform work</h3>
        <ul class="project-more__list">
          ${other
            .map(
              (project) => `
            <li>
              <button type="button" class="project-more__item" data-project-id="${project.id}">
                <span class="project-more__name">${project.name}</span>
                <span class="project-more__summary">${project.description}</span>
              </button>
            </li>`
            )
            .join("")}
        </ul>
      </div>`
      : "";

  container.innerHTML = `<div class="project-index">${featuredHtml}</div>${otherHtml}`;
}

function retiredRenderEducation() {
  const block = document.querySelector(".education-block");
  const container = document.getElementById("education-list");
  if (!container) return;

  if (!portfolioData.education.length) {
    block?.remove();
    return;
  }

  container.innerHTML = portfolioData.education
    .map(
      (edu) => `
      <p class="education-line">
        <strong>${edu.degree}, ${edu.major}</strong> — ${edu.institution} (${edu.year}${edu.gpa ? `, GPA ${edu.gpa}` : ""})
      </p>`
    )
    .join("");

}

function renderServices() {
  const container = document.getElementById("services-grid");
  if (!container) return;

  const icons = {
    code: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    globe: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    layout: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
    zap: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    spark: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M5 19l1 3 1-3 3-1-3-1-1-3-1 3-3 1 3 1z"/></svg>`
  };

  container.innerHTML = portfolioData.services
    .map(
      (service) => `
      <article class="service-card reveal">
        <div class="service-card__icon">${icons[service.icon] || icons.code}</div>
        <h3 class="service-card__title">${service.title}</h3>
        <p class="service-card__description">${service.description}</p>
      </article>`
    )
    .join("");

}

/* ============================================
   Project Filter (legacy — filters removed from UI)
   ============================================ */
function initProjectFilter() {
  const filterBtns = document.querySelectorAll(".projects__filter-btn");
  const grid = document.getElementById("projects-grid");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });

      const cards = grid.querySelectorAll(".project-card");
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.remove("is-filtering");
          void card.offsetWidth;
          card.classList.add("is-filtering");
        }
      });
    });
  });
}

/* ============================================
   Project Modal
   ============================================ */
function retiredInitProjectModal() {
  const modal = document.getElementById("project-modal");
  const overlay = document.getElementById("modal-overlay");
  const closeBtn = document.getElementById("modal-close");
  const grid = document.getElementById("projects-grid");

  const openFromEvent = (e) => {
    const trigger = e.target.closest("[data-project-id]");
    if (!trigger || e.target.closest("a[href]")) return;
    openProjectModal(trigger.dataset.projectId);
  };

  grid.addEventListener("click", openFromEvent);

  grid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const trigger = e.target.closest("[data-project-id]");
      if (!trigger) return;
      e.preventDefault();
      openProjectModal(trigger.dataset.projectId);
    }
  });

  closeBtn.addEventListener("click", closeProjectModal);
  overlay.addEventListener("click", closeProjectModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeProjectModal();
    }
  });
}

function retiredOpenProjectModal(projectId) {
  const project = portfolioData.projects.find((p) => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const content = document.getElementById("modal-content");
  lastFocusedElement = document.activeElement;

  content.innerHTML = `
    <img src="${project.image}" alt="${project.name}" class="modal__image">
    <h2 class="modal__title" id="modal-title">${project.name}</h2>

    <div class="modal__section">
      <h3 class="modal__section-title">Overview</h3>
      <p class="modal__section-text">${project.description}</p>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-title">Problem</h3>
      <p class="modal__section-text">${project.problem}</p>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-title">Solution</h3>
      <p class="modal__section-text">${project.solution}</p>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-title">My Role</h3>
      <p class="modal__section-text">${project.role}</p>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-title">Technologies</h3>
      <p class="modal__section-text">${project.technologies.join(", ")}</p>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-title">Features</h3>
      <ul class="modal__features">
        ${project.features.map((f) => `<li>${f}</li>`).join("")}
      </ul>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-title">Challenges</h3>
      <ul class="modal__challenges">
        ${project.challenges.map((c) => `<li>${c}</li>`).join("")}
      </ul>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-title">Results</h3>
      <p class="modal__section-text">${project.results}</p>
    </div>

    ${
      isPublicUrl(project.github) || isPublicUrl(project.liveDemo)
        ? `<div class="modal__actions">
            ${
              isPublicUrl(project.github)
                ? `<a href="${project.github}" class="btn btn--secondary" target="_blank" rel="noopener noreferrer">GitHub</a>`
                : ""
            }
            ${
              isPublicUrl(project.liveDemo)
                ? `<a href="${project.liveDemo}" class="btn btn--primary" target="_blank" rel="noopener noreferrer">Live demo</a>`
                : ""
            }
          </div>`
        : ""
    }`;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").focus();
}

function retiredCloseProjectModal() {
  const modal = document.getElementById("project-modal");
  modal.hidden = true;
  document.body.style.overflow = "";

  if (lastFocusedElement) {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

/* ============================================
   Contact Form (mailto fallback)
   ============================================ */
function retiredInitContactForm() {
  const form = document.getElementById("contact-form");
  const email = portfolioData.personal.email;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#contact-name");
    const emailInput = form.querySelector("#contact-email-input");
    const subject = form.querySelector("#contact-subject");
    const message = form.querySelector("#contact-message");

    let valid = true;

    [name, emailInput, subject, message].forEach((field) => {
      field.classList.remove("is-invalid");
      if (!field.value.trim()) {
        field.classList.add("is-invalid");
        valid = false;
      }
    });

    if (!valid) return;

    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(
      `Name: ${name.value}\nEmail: ${emailInput.value}\n\n${message.value}`
    )}`;

    window.location.href = mailtoLink;
  });
}

/* ============================================
   Footer Year
   ============================================ */
function retiredInitFooterYear() {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
