import Image from "next/image";
import type { ArtVariant } from "@/content/types";
const images: Record<ArtVariant, string> = { arches: "branding", ribbons: "studio", botanic: "branding", interface: "digital", monolith: "studio", rings: "branding" };
/** AI-generated concept images; never presented as completed client work. */
export function ProjectArt({ variant, className }: { variant: ArtVariant; uid: string; className?: string }) {
  return <Image src={`/images/editorial/${images[variant]}.webp`} alt="Exploration visuelle générée par IA" width={1536} height={1024} sizes="(max-width: 767px) 100vw, 66vw" className={`editorial-image ${className ?? ""}`} />;
}
