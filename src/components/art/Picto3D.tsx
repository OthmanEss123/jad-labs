import { Icon, type IconName } from "@/components/ui/Icon";
import type { ServiceVisual } from "@/content/types";
const symbols: Record<ServiceVisual, IconName> = { cube: "target", ring: "layers", pillars: "chip", play: "play", bars: "chart" };
/** Simple static line icons keep service navigation clear and lightweight. */
export function Picto3D({ visual, size = "md" }: { visual: ServiceVisual; size?: "md" | "lg" }) {
  return <span className={`service-symbol service-symbol--${size}`} aria-hidden="true"><Icon name={symbols[visual]} /></span>;
}
