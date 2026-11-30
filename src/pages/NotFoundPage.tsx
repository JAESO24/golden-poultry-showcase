import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="page-head shell not-found">
      <p className="kicker">Erreur 404</p>
      <h1>Cette poule s’est échappée.</h1>
      <p className="page-lead">La page que vous cherchez n’existe pas, ou plus.</p>
      <Link className="btn btn-primary" to="/">Retour à l’accueil</Link>
    </section>
  );
}
