import Image from "next/image";
import { ProjectArt } from "@/components/art/ProjectArt";
import type { MediaItem } from "@/content/types";

/** Renders a real image/video when provided, otherwise the demo art composition. */
export function ProjectMedia({
  media,
  uid,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  className = "media",
}: {
  media: MediaItem;
  uid: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  if (media.type === "image" && media.src) {
    return (
      <Image
        className={className}
        src={media.src}
        alt={media.alt}
        width={media.width ?? 1600}
        height={media.height ?? 1000}
        sizes={sizes}
        priority={priority}
      />
    );
  }
  if (media.type === "video" && media.src) {
    return (
      <video className={className} controls preload="none" poster={media.poster} playsInline width={media.width} height={media.height}>
        <source src={media.src} type="video/mp4" />
        {media.captions ? <track kind="captions" src={media.captions} srcLang="fr" label="Français" default /> : null}
        {media.alt}
      </video>
    );
  }
  return (
    <div className={`${className} media--art`} role="img" aria-label={media.alt}>
      <ProjectArt variant={media.art ?? "monolith"} uid={uid} />
    </div>
  );
}
