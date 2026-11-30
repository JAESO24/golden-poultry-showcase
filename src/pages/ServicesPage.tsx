import { ArrowRight, Plus } from "lucide-react";
import Split from "@/components/Split";
import { mailto, media, services } from "@/lib/siteData";

const questions = [
  { q: "Quels sujets d’élevage proposez-vous ?", a: "Des poussins d’un jour, des pintadeaux et des dindonneaux. Les quantités et les dates dépendent des arrivages : appelez-nous pour réserver." },
  { q: "Sur quels sujets portent les conseils ?", a: "Surtout l’alimentation, la biosécurité et la vaccination. Ce sont les trois points qui font la différence sur les pertes d’une bande." },
  { q: "Que dois-je préparer avant de vous contacter ?", a: "L’espèce que vous visez, où vous en êtes (idée, terrain, bâtiment déjà construit…), votre localité et le nombre de sujets envisagé. Ça suffit pour un premier échange." },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-head shell">
        <p className="kicker" data-reveal>Services aux éleveurs</p>
        <Split as="h1" lines={["Monter un élevage,", "sans partir de zéro."]} />
        <p className="page-lead" data-reveal>On fait de l’élevage tous les jours. Ce qu’on a appris, on le partage avec celles et ceux qui se lancent.</p>
      </section>

      <section className="section shell steps-section">
        <figure className="steps-photo" data-unveil><img src={media.heroPhoto} alt="Bâtiment d’élevage ouvert avec des poules rousses" loading="lazy" /></figure>
        <div className="steps">
          <span className="steps-line" data-grow aria-hidden="true" />
          <ol>
          {services.map((service) => (
            <li key={service.title} data-reveal>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <a className="link" href={mailto(`Service : ${service.title}`)}>En parler <ArrowRight size={15} aria-hidden="true" /></a>
            </li>
          ))}
          </ol>
        </div>
      </section>

      <section className="section shell group">
        <div className="group-grid">
          <div>
            <h2 data-reveal>Questions fréquentes</h2>
            <a className="btn btn-primary" href={mailto("Projet avicole", "Bonjour,\n\nEspèce : \nLocalité : \nOù en est le projet : \nNombre de sujets envisagé : \n")} data-reveal>Décrire mon projet <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="accordion" data-stagger>
            {questions.map((item, index) => (
              <details key={item.q} open={index === 0}>
                <summary>{item.q}<Plus size={18} aria-hidden="true" /></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
