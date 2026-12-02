// Technologies shown on the 3D spiral, in order.
// `icon` must be a key of the icon map in src/components/TechIcon.tsx.

export type Tech = { name: string; icon: string; color: string; /** One line shown in the hover tooltip. */ note: string };

export const stack: Tech[] = [
  { name: "Python", icon: "python", color: "#FFD43B", note: "Backend logic, scripting and automation." },
  { name: "Django", icon: "django", color: "#44B78B", note: "Batteries-included web framework for APIs and admin tools." },
  { name: "JavaScript", icon: "javascript", color: "#F7DF1E", note: "The language I use on both the client and the server." },
  { name: "Node.js", icon: "node", color: "#6CC24A", note: "JavaScript on the server: APIs and real-time services." },
  { name: "Express", icon: "express", color: "#EDEBE6", note: "Minimal Node framework for REST APIs." },
  { name: "React", icon: "react", color: "#61DAFB", note: "Component-driven interfaces for the web." },
  { name: "React Native", icon: "react", color: "#61DAFB", note: "One codebase for the iOS and Android apps." },
  { name: "Vite", icon: "vite", color: "#A78BFA", note: "Fast dev server and build tool for React apps." },
  { name: "TanStack Query", icon: "tanstack", color: "#FF6B6B", note: "Server-state caching, retries and background refetching." },
  { name: "Tailwind CSS", icon: "tailwind", color: "#38BDF8", note: "Utility-first styling that keeps design consistent." },
  { name: "SCSS", icon: "sass", color: "#F472B6", note: "Structured, variable-driven stylesheets." },
  { name: "PostgreSQL", icon: "postgres", color: "#6FA8DC", note: "Relational data with real constraints and indexes." },
  { name: "Kafka", icon: "kafka", color: "#EDEBE6", note: "Event streaming between services." },
  { name: "WebSockets", icon: "websocket", color: "#E8384F", note: "Live, two-way connections for real-time features." },
  { name: "Docker", icon: "docker", color: "#4DA3FF", note: "Reproducible environments from laptop to server." },
  { name: "Vitest", icon: "vitest", color: "#A3E635", note: "Fast unit tests that run alongside Vite." },
  { name: "Jest", icon: "jest", color: "#F87171", note: "Unit and integration tests for JavaScript and React Native." },
  { name: "PHP", icon: "php", color: "#8892BF", note: "Maintaining and improving Drupal and WordPress sites." },
];
