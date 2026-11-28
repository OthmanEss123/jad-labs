import Image from "next/image";

/**
 * Original JadLabs logo — the ONLY authorised mark.
 * Rendered from the untouched source PNG (160×200), object-fit: contain,
 * no filter, no recolouring, no cropping. The file carries its own #0C1014
 * background, so it must be placed on an ink (#0C1014) surface.
 */
export function Logo({ height = 72, priority = false }: { height?: number; priority?: boolean }) {
  const width = Math.round((height * 160) / 200);
  return (
    <Image
      src="/brand/jadlabs-logo-original.png"
      alt="JadLabs"
      width={width}
      height={height}
      priority={priority}
      unoptimized
      style={{ width, height, objectFit: "contain" }}
    />
  );
}
