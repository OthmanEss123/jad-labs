import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <section className="section section--ink notfound">
      <div className="container notfound__inner">
        <p className="eyebrow">Erreur 404</p>
        <h1>Cette page n’existe pas</h1>
        <p className="lead">Le lien est peut-être ancien ou la page a été déplacée.</p>
        <div className="hero__actions">
          <Link href="/" className="btn">
            Retour à l’accueil <Icon name="arrow" />
          </Link>
          <Link href="/projets" className="btn btn--ghost">
            Voir les réalisations
          </Link>
        </div>
      </div>
    </section>
  );
}
