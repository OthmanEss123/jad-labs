import { SceneMount } from "@/components/three/SceneMount";
export function LabExperiment() {
  return <div className="lab-exp"><SceneMount scene="lab" fallback="" className="scene--lab-exp" /><p className="muted lab-exp__hint">Recherche de direction artistique : une mise en scène photoréaliste créée avec l’IA, présentée en image fixe.</p></div>;
}
