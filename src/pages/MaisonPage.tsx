import { ArrowRight, Download, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import Split from "@/components/Split";
import { documents, founder, media, partners } from "@/lib/siteData";

const trades = [
  { title: "Produire", text: "Poulets de chair, pintades, dindes, pondeuses : l’élevage est le point de départ de tout le reste." },
  { title: "Distribuer", text: "Vente aux particuliers comme aux professionnels, à Bingerville et dans plusieurs localités de l’intérieur." },
  { title: "Transmettre", text: "Formation et conseil pour celles et ceux qui veulent monter ou améliorer leur propre élevage." },
];

const entities = [
  { name: "Société Ivoirienne de Volaille", role: "Production de poulets de chair, pintades, dindes, pondeuses et autres volailles." },
  { name: "Poussins d’Or", role: "Fourniture de poussins aux éleveurs." },
  { name: "Société Ivoirienne de Production d’Aliment de Volaille", role: "Aliments pour volailles, en miettes ou en granulés." },
  { name: "GDV", role: "Distribution de matériel avicole." },
];

export default function MaisonPage() {
  return (
    <>
      <section className="page-head shell">
        <p className="kicker" data-reveal>La maison</p>
        <Split as="h1" lines={["Une entreprise ivoirienne,", "née dans les poulaillers."]} />
      </section>

      <section className="shell founder">
        <figure className="founder-photo" data-unveil><img src={media.founderPhoto} alt={`${founder.name}, ${founder.role.toLowerCase()} de Volailles d’Or`} /></figure>
        <div className="founder-copy" data-reveal>
          <p className="founder-lead">Volailles d’Or produit, distribue et commercialise de la volaille depuis Bingerville. L’entreprise forme aussi des éleveurs, parce qu’une filière solide a besoin de monde qui sait faire.</p>
          <p>Elle est dirigée par <a href={founder.facebook} target="_blank" rel="noreferrer">{founder.name}</a>. Sa mission tient en une phrase : offrir une volaille de qualité, au meilleur goût fermier et à un prix accessible.</p>
          <p className="founder-sign">{founder.name}<small>{founder.role}</small></p>
        </div>
      </section>

      <section className="section trades">
        <div className="shell">
          <Split lines={["Trois métiers", "qui se tiennent."]} />
          <div className="trades-grid" data-stagger>
            {trades.map((trade) => <article key={trade.title}><h3>{trade.title}</h3><p>{trade.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section vision">
        <div className="shell vision-box" data-reveal>
          <p className="kicker">Notre cap</p>
          <blockquote>Devenir une référence de l’élevage en Afrique et contribuer durablement à la sécurité alimentaire.</blockquote>
          <ul><li>Proximité</li><li>Réactivité</li><li>Exigence de qualité</li></ul>
        </div>
      </section>

      <section className="section shell group">
        <div className="group-grid">
          <div>
            <h2 data-reveal>Le groupe</h2>
            <p data-reveal>La présentation de l’entreprise cite quatre structures, chacune sur son métier.</p>
          </div>
          <div className="accordion" data-stagger>
            {entities.map((entity) => (
              <details key={entity.name}>
                <summary>{entity.name}<Plus size={18} aria-hidden="true" /></summary>
                <p>{entity.role}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell logos-section">
        <h2 className="small-title" data-reveal>Ils nous ont croisés en chemin</h2>
        <div className="logos" data-stagger>
          {partners.map((partner) => <span key={partner.name}><img src={partner.image} alt={partner.name} title={partner.name} loading="lazy" /></span>)}
        </div>
      </section>

      <section className="section shell docs">
        <h2 className="small-title" data-reveal>Documents à télécharger</h2>
        <div className="docs-list" data-stagger>
          {documents.map((document) => (
            <a key={document.href} href={document.href} target="_blank" rel="noreferrer"><span>{document.title}</span><small>PDF</small><Download size={18} aria-hidden="true" /></a>
          ))}
        </div>
        <Link className="link" to="/services" data-reveal>Découvrir nos services <ArrowRight size={16} aria-hidden="true" /></Link>
      </section>
    </>
  );
}
