import type { ReactNode } from "react";

export type SpiralItem = {
  src?: string;
  alt?: string;
  href?: string;
  target?: string;
  label?: string;
  id?: string | number;
  /** Local addition to the upstream component: render this instead of an <img>. */
  node?: ReactNode;
};

export type InfiniteSpiralProps = {
  items?: (string | SpiralItem)[];
  speed?: number;
  direction?: "up" | "down";
  animationMode?: "auto" | "drag" | "scroll" | "all";
  radius?: number;
  cardWidth?: number;
  cardHeight?: number;
  verticalSpacing?: number;
  perspective?: number;
  cardsPerTurn?: number;
  rotation?: number;
  cardTilt?: number;
  cardRadius?: number;
  centerScale?: number;
  edgeFade?: number;
  edgeBlur?: number;
  pauseOnHover?: boolean;
  imageFit?: "cover" | "contain";
  grayscale?: number;
  className?: string;
};

export default function InfiniteSpiral(props: InfiniteSpiralProps): React.JSX.Element;
