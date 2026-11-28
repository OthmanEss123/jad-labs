/** Neutral architectural surface; all decorative pseudo-3D has been removed. */
export function Architecture({ variant = "hero" }: { variant?: "hero" | "contact" | "agency"; uid: string }) {
  return <div className={`architecture architecture--${variant}`} aria-hidden="true" />;
}
