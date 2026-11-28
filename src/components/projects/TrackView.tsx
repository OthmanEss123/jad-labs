"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

export function TrackView({ slug }: { slug: string }) {
  useEffect(() => {
    track("project_view", { slug });
  }, [slug]);
  return null;
}
