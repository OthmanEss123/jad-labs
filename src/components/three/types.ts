export type SceneName = "hero" | "case" | "lab" | "contact";

export interface SceneControls {
  /** 0 = stacked, 1 = spread (Lab plates). */
  spread?: number;
  /** Extra Y rotation in radians, driven by accessible buttons outside the canvas. */
  turn?: number;
}

export interface SceneProps {
  active: boolean;
  onReady: () => void;
  onLost: () => void;
  dpr: [number, number];
  controls?: SceneControls;
  interactive?: boolean;
}
