// Technologies shown on the 3D spiral, in order.
// `icon` must be a key of the icon map in src/components/TechIcon.tsx.

export type Tech = { name: string; icon: string; color: string };

export const stack: Tech[] = [
  { name: "Python", icon: "python", color: "#FFD43B" },
  { name: "Django", icon: "django", color: "#44B78B" },
  { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
  { name: "Node.js", icon: "node", color: "#6CC24A" },
  { name: "Express", icon: "express", color: "#EDEBE6" },
  { name: "React", icon: "react", color: "#61DAFB" },
  { name: "React Native", icon: "react", color: "#61DAFB" },
  { name: "Vite", icon: "vite", color: "#A78BFA" },
  { name: "TanStack Query", icon: "tanstack", color: "#FF6B6B" },
  { name: "Tailwind CSS", icon: "tailwind", color: "#38BDF8" },
  { name: "SCSS", icon: "sass", color: "#F472B6" },
  { name: "PostgreSQL", icon: "postgres", color: "#6FA8DC" },
  { name: "Kafka", icon: "kafka", color: "#EDEBE6" },
  { name: "WebSockets", icon: "websocket", color: "#E8384F" },
  { name: "Docker", icon: "docker", color: "#4DA3FF" },
  { name: "Vitest", icon: "vitest", color: "#A3E635" },
  { name: "Jest", icon: "jest", color: "#F87171" },
  { name: "PHP", icon: "php", color: "#8892BF" },
];
