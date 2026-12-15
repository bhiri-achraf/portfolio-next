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
  },
  {
    title: "E-commerce Store",
    description:
      "Customer-facing storefront: product browsing, cart and checkout, rendered for SEO and powered by the same API.",
    year: 2026,
    kind: "frontend",
    mainTech: "Next.js",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
    inProgress: true,
  },
];
