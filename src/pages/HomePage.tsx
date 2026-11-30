import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Split from "@/components/Split";
import { contact, events, media, selection, services } from "@/lib/siteData";

const ribbon = ["Poulet de chair", "Pintade", "Dinde", "Cuisses", "Ailes", "Blanc", "Gésiers", "Œufs", "Poussins d’un jour"];
const sara = events[0];

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media">
          <img src={media.heroPhoto} alt="" data-parallax="14" />
        </div>
        <div className="hero-copy">
          <p className="hero-place">Bingerville · Abidjan</p>
          <h1 id="hero-title" className="split hero-title">
            <span className="line"><span>Vous servir</span></span>
            <span className="line"><span>de la volaille</span></span>
            <span className="line"><span>comme de <span className="gold">l’Or
              <svg viewBox="0 0 220 24" aria-hidden="true" preserveAspectRatio="none"><path data-draw d="M4 17c38-9 93-13 140-9 25 2 47 5 72 2" /></svg>
            </span>.</span></span>
          </h1>
          <p className="hero-lead" data-reveal>Nous élevons et vendons poulets, pintades et dindes, et nous aidons ceux qui veulent se lancer dans l’élevage.</p>
          <div className="hero-actions" data-reveal>
            <Link className="btn btn-primary" to="/produits">Voir nos produits <ArrowRight size={17} aria-hidden="true" /></Link>
            <a className="btn btn-glass" href={`tel:+${contact.phones[0].digits}`}><Phone size={16} aria-hidden="true" /> Appeler</a>
          </div>
        </div>
      </section>

      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {[0, 1].map((copy) => <span key={copy}>{ribbon.map((word) => <span key={word}>{word}<i>✦</i></span>)}</span>)}
        </div>
      </div>

      <section className="section intro">
        <div className="shell intro-grid">
          <div>
            <p className="kicker" data-reveal>Notre mission</p>
            <Split lines={["Une volaille de qualité,", "au goût fermier,", "à un prix accessible."]} />
            <p className="intro-text" data-reveal>Volailles d’Or est une entreprise ivoirienne installée à Bingerville. On produit, on distribue, et on forme. Trois métiers qui se tiennent : quand on élève soi-même ce qu’on vend, on sait de quoi on parle.</p>
            <Link className="link" to="/maison" data-reveal>Notre histoire <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <figure className="intro-photo" data-unveil>
            <img src={media.brandPhoto} alt="Poulets dans un bâtiment d’élevage lumineux" loading="lazy" />
          </figure>
        </div>
      </section>

      <section className="hscroll" data-hscroll aria-labelledby="selection-title">
        <div className="hscroll-head shell">
          <p className="kicker">La sélection</p>
          <Split id="selection-title" lines={["De la ferme", "à votre cuisine."]} />
        </div>
        <div className="hscroll-track">
          {selection.map((family) => (
            <Link className="pick" to={`/produits#${family.id}`} key={family.id}>
              <span className="pick-photo"><img src={family.image} alt={family.alt} loading="lazy" /></span>
              <span className="pick-name">{family.name}</span>
              <span className="pick-line">{family.line}</span>
            </Link>
          ))}
          <div className="pick pick-end">
            <p>Une envie précise, une grosse commande ?</p>
            <a href={`tel:+${contact.phones[0].digits}`}>{contact.phones[0].display}</a>
            <a href={`tel:+${contact.phones[1].digits}`}>{contact.phones[1].display}</a>
          </div>
        </div>
      </section>

      <section className="section services-teaser">
        <div className="shell teaser-grid">
          <div className="teaser-copy">
            <p className="kicker" data-reveal>Pour les éleveurs</p>
            <Split lines={["Un projet d’élevage ?", "On vous accompagne."]} />
            <ul className="teaser-list" data-stagger>
              {services.map((service) => <li key={service.title}><strong>{service.title}</strong><span>{service.description}</span></li>)}
            </ul>
            <Link className="btn btn-dark" to="/services" data-reveal>Les services en détail <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <figure className="teaser-photo" data-unveil>
            <img src={media.founderPhoto} alt="Armel Omar Mah Zalet, directeur général de Volailles d’Or" loading="lazy" />
            <figcaption>Armel Omar Mah Zalet, directeur général</figcaption>
          </figure>
        </div>
      </section>

      <section className="moment" aria-labelledby="moment-title">
        <div className="moment-media"><img src={sara.photos[0].src} alt={sara.photos[0].caption} loading="lazy" data-parallax="18" /></div>
        <div className="moment-card" data-reveal>
          <p className="kicker">{sara.date}</p>
          <h2 id="moment-title">Prix spécial au SARA 2025</h2>
          <p>{sara.description}</p>
          <Link className="link" to="/galerie">Voir les photos <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="section call">
        <div className="shell call-box" data-reveal>
          <h2>Une commande, une question ? Appelez-nous.</h2>
          <div className="call-phones">
            {contact.phones.map((phone) => <a key={phone.digits} href={`tel:+${phone.digits}`}><Phone size={18} aria-hidden="true" />{phone.display}</a>)}
          </div>
          <Link to="/contact" className="link">Ou écrivez-nous <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
