import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Split from "@/components/Split";
import { contact, mailto, selection } from "@/lib/siteData";

export default function ProductsPage() {
  return (
    <>
      <section className="page-head shell">
        <p className="kicker" data-reveal>Nos produits</p>
        <Split as="h1" lines={["Ce qu’on élève,", "ce qu’on vend."]} />
        <p className="page-lead" data-reveal>Volaille entière, découpes, œufs et sujets pour l’élevage. Les prix bougent avec la saison et les arrivages : un coup de fil suffit pour les connaître.</p>
      </section>

      <nav className="chips shell" aria-label="Familles de produits" data-stagger>
        {selection.map((family) => <a key={family.id} href={`#${family.id}`}>{family.name}</a>)}
      </nav>

      <div className="families shell">
        {selection.map((family, index) => (
          <article className={`family${index % 2 ? " is-flipped" : ""}`} id={family.id} key={family.id}>
            <figure className="family-photo" data-unveil><img src={family.image} alt={family.alt} loading="lazy" /></figure>
            <div className="family-copy" data-reveal>
              <h2>{family.name}</h2>
              <p>{family.line}</p>
              <ul className="tags">{family.formats.map((format) => <li key={format}>{format}</li>)}</ul>
              <a className="link" href={mailto(`Prix et disponibilité : ${family.name}`, `Bonjour, je voudrais connaître vos prix et disponibilités pour : ${family.name}.`)}>
                Demander le prix <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <section className="section call">
        <div className="shell call-box" data-reveal>
          <h2>Pour commander, le plus simple reste de nous appeler.</h2>
          <div className="call-phones">
            {contact.phones.map((phone) => <a key={phone.digits} href={`tel:+${phone.digits}`}><Phone size={18} aria-hidden="true" />{phone.display}</a>)}
          </div>
          <Link to="/recettes" className="link">Besoin d’idées pour cuisiner ? <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
