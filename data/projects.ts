import type { IProject } from "@/types";

export const projects: IProject[] = [
  {
    title: "E-commerce API",
    description:
      "REST API for an online store: catalog, customers, orders and content, secured with OAuth2 / JWT, with database migrations handled by Flyway.",
    year: 2026,
    kind: "backend",
    mainTech: "Spring Boot",
    stack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "Docker"],
    repoUrl: "https://github.com/bhiri-achraf/ecommerce-springboot",
  },
  {
    title: "E-commerce Back-office",
    description:
      "Admin dashboard to manage products, categories, customers and orders, connected to the Spring Boot API with authentication.",
    year: 2026,
    kind: "frontend",
    mainTech: "Angular",
    stack: ["Angular", "TypeScript", "Tailwind"],
    repoUrl: "https://github.com/bhiri-achraf/ecommerce-back-office",
    liveUrl: "https://admin.207-11-163-143.sslip.io",
  },
  {
    title: "E-commerce Store",
    description:
      "Customer-facing storefront: product browsing, cart and checkout, rendered for SEO and powered by the same API.",
    year: 2026,
    kind: "frontend",
    mainTech: "Next.js",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
    repoUrl: "https://github.com/bhiri-achraf/ecommerce-storefront",
    liveUrl: "https://shop.207-11-163-143.sslip.io",
  },
  {
    title: "Drive API",
    description:
      "Cloud storage backend: folders, uploads with versions, sharing by role, invitations and share links, trash, comments and activity, with search inside PDFs and pictures.",
    year: 2026,
    kind: "backend",
    mainTech: "Spring Boot",
    stack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "Docker"],
    repoUrl: "https://github.com/bhiri-achraf/drive",
  },
  {
    title: "Drive App",
    description:
      "File manager for the Drive API: grid and list views, drag and drop uploads, previews, sharing dialogs, versions and activity.",
    year: 2026,
    kind: "frontend",
    mainTech: "Angular",
    stack: ["Angular", "TypeScript", "Tailwind"],
    repoUrl: "https://github.com/bhiri-achraf/drive-front",
    liveUrl: "https://drive.207-11-163-143.sslip.io",
  },
  {
    title: "Jobsearch API",
    description:
      "Hiring platform backend: candidate profiles and CVs, companies and job posts, applications with a status workflow, timed online tests, interviews, notifications and AI matching of CVs to jobs.",
    year: 2026,
    kind: "backend",
    mainTech: "Spring Boot",
    stack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "Docker"],
    repoUrl: "https://github.com/bhiri-achraf/job-search",
  },
  {
    title: "Jobsearch App",
    description:
      "Job board for candidates and employers: job search, applications and tests for candidates; a hiring pipeline, test grading and interview planning for employers; an admin area.",
    year: 2026,
    kind: "frontend",
    mainTech: "Angular",
    stack: ["Angular", "TypeScript", "Tailwind"],
    repoUrl: "https://github.com/bhiri-achraf/jobsearch-front",
    liveUrl: "https://jobs.207-11-163-143.sslip.io",
  },
  {
    title: "ERP API",
    description:
      "Company management backend: purchasing, sales, stock, invoices, payments, returns and credit notes. Every document writes its own double-entry journal entry, and stock is a ledger of movements.",
    year: 2026,
    kind: "backend",
    mainTech: "Spring Boot",
    stack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "Docker"],
    repoUrl: "https://github.com/bhiri-achraf/erp",
  },
  {
    title: "ERP App",
    description:
      "Back office for the ERP API: dashboard, purchase and sales orders, deliveries, invoicing, stock levels, trial balance, employees and users with roles.",
    year: 2026,
    kind: "frontend",
    mainTech: "Angular",
    stack: ["Angular", "TypeScript", "Tailwind"],
    repoUrl: "https://github.com/bhiri-achraf/erp-front",
    liveUrl: "https://erp.207-11-163-143.sslip.io",
  },
  {
    title: "Tracking API",
    description:
      "Live trolley tracking backend: GPS positions arrive over MQTT, pass through Kafka and reach the map over WebSocket. PostGIS checks the zones and opens an alert when a trolley leaves them.",
    year: 2026,
    kind: "backend",
    mainTech: "Spring Boot",
    stack: ["Java", "Spring Boot", "Kafka", "MQTT", "PostgreSQL", "Redis", "Docker"],
    repoUrl: "https://github.com/bhiri-achraf/tracking",
  },
  {
    title: "Tracking App",
    description:
      "Live map for the Tracking API: trolleys that move in real time (simulated in the demo), zones, alerts when a trolley leaves its zones, and the route of past trips.",
    year: 2026,
    kind: "frontend",
    mainTech: "Angular",
    stack: ["Angular", "TypeScript", "Tailwind"],
    repoUrl: "https://github.com/bhiri-achraf/tracking-front",
    liveUrl: "https://tracking.207-11-163-143.sslip.io",
  },
];
