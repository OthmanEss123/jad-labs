import Image from "next/image";
import type { SceneName, SceneControls } from "./types";
const images = {
  hero: { file: "digital", alt: "Exploration digitale : ordinateur et smartphone, visuel créé avec l’IA" },
  case: { file: "branding", alt: "Exploration de marque : papeterie et édition, visuel créé avec l’IA" },
  lab: { file: "mobile", alt: "Recherche de direction artistique digitale, visuel créé avec l’IA" },
  contact: { file: "studio", alt: "Univers créatif du studio, mise en scène créée avec l’IA" },
};
/** Static editorial photographs replace all real-time WebGL scenes. */
export function SceneMount({ scene, className, eager = false }: {
  scene: SceneName; fallback: string; className?: string; eager?: boolean;
  controls?: SceneControls; interactive?: boolean;
}) {
  const image = images[scene];
  return <figure className={`editorial-scene ${className ?? ""}`} data-scene={scene} data-mode="image"><Image src={`/images/editorial/${image.file}.webp`} alt={image.alt} width={1536} height={1024} sizes="(max-width: 800px) 100vw, 50vw" preload={eager} /><figcaption>Exploration visuelle · IA</figcaption></figure>;
}
