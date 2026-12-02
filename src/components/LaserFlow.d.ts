import type { ComponentProps, RefObject } from "react";

export type LaserFlowProps = {
  /** Element the beam lands on. */
  surfaceRef?: RefObject<HTMLElement | null>;
  beamPosition?: number;
  surfaceLevel?: number;
  color?: string;
  intensity?: number;
  beamWidth?: number;
  flare?: number;
  spread?: number;
  spill?: number;
  fog?: number;
  dust?: number;
  streaks?: number;
  dots?: number;
  pulse?: number;
  speed?: number;
  seed?: number;
  mouseInteraction?: boolean;
  revealImage?: string;
  revealRadius?: number;
  revealOpacity?: number;
  intro?: boolean;
  theme?: "dark" | "light";
  paused?: boolean;
  dpr?: number;
} & Omit<ComponentProps<"div">, "ref">;

export function LaserFlow(props: LaserFlowProps): React.JSX.Element;
export default LaserFlow;
