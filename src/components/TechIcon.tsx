import type { IconType } from "react-icons";
import {
  SiApachekafka,
  SiDjango,
  SiDocker,
  SiExpress,
  SiJavascript,
  SiJest,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSass,
  SiTailwindcss,
  SiTanstack,
  SiVite,
  SiVitest,
} from "react-icons/si";
import { TbPlugConnected, TbCode } from "react-icons/tb";

const ICONS: Record<string, IconType> = {
  python: SiPython,
  django: SiDjango,
  javascript: SiJavascript,
  node: SiNodedotjs,
  express: SiExpress,
  react: SiReact,
  vite: SiVite,
  tanstack: SiTanstack,
  tailwind: SiTailwindcss,
  sass: SiSass,
  postgres: SiPostgresql,
  kafka: SiApachekafka,
  websocket: TbPlugConnected,
  docker: SiDocker,
  vitest: SiVitest,
  jest: SiJest,
  php: SiPhp,
};

export default function TechIcon({ icon, color, size = 30 }: { icon: string; color: string; size?: number }) {
  const Icon = ICONS[icon] ?? TbCode;
  return <Icon aria-hidden="true" size={size} color={color} />;
}
