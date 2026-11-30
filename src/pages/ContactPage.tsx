import { useState, type FormEvent } from "react";
import { ArrowRight, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import Split from "@/components/Split";
import { openConsentPanel, saveConsent, useConsent } from "@/lib/consent";
import { contact, mailto, socialLinks } from "@/lib/siteData";

const topics = ["Commande ou prix", "Projet d’élevage", "Formation", "Autre chose"];

export default function ContactPage() {
  const consent = useConsent();
  const [topic, setTopic] = useState(topics[0]);

  // Pas de serveur : le formulaire prépare un e-mail dans la messagerie du visiteur, rien n'est stocké ici.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `${data.get("message")}\n\n${data.get("name")}${data.get("phone") ? ` · ${data.get("phone")}` : ""}`;
    window.location.href = mailto(`${topic} — ${data.get("name")}`, body);
  };

  return (
    <>
      <section className="page-head shell">
        <p className="kicker" data-reveal>Contact</p>
        <Split as="h1" lines={["Un coup de fil,", "c’est souvent plus simple."]} />
      </section>

      <section className="shell contact-grid">
        <div className="contact-cards" data-stagger>
          {contact.phones.map((phone) => (
            <a className="contact-card is-phone" key={phone.digits} href={`tel:+${phone.digits}`}><Phone size={20} aria-hidden="true" /><span>{phone.display}</span></a>
          ))}
          <a className="contact-card" href={`mailto:${contact.email}`}><Mail size={20} aria-hidden="true" /><span>{contact.email}</span></a>
          <a className="contact-card" href={`mailto:${contact.facebookEmail}`}><Mail size={20} aria-hidden="true" /><span>{contact.facebookEmail}</span></a>
          <div className="contact-card is-address"><MapPin size={20} aria-hidden="true" /><span>{contact.street}<br />{contact.city}</span></div>
          <div className="contact-social">
            <a href={socialLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={19} aria-hidden="true" /></a>
            <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19} aria-hidden="true" /></a>
          </div>
        </div>

        <form className="contact-form" onSubmit={onSubmit} data-reveal>
          <h2>Écrire un message</h2>
          <fieldset>
            <legend>C’est à propos de…</legend>
            <div className="topic-row">
              {topics.map((item) => (
                <label key={item} className={topic === item ? "is-active" : ""}>
                  <input type="radio" name="topic" value={item} checked={topic === item} onChange={() => setTopic(item)} />{item}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="field"><span>Votre nom</span><input name="name" required autoComplete="name" /></label>
          <label className="field"><span>Téléphone <small>(facultatif)</small></span><input name="phone" type="tel" autoComplete="tel" /></label>
          <label className="field"><span>Message</span><textarea name="message" rows={5} required /></label>
          <button className="btn btn-primary" type="submit">Préparer l’e-mail <ArrowRight size={16} aria-hidden="true" /></button>
          <p className="form-note">Le bouton ouvre votre messagerie avec le message prérempli. Rien n’est envoyé ni enregistré par ce site.</p>
        </form>
      </section>

      <section className="section shell map-section">
        <div className="map" data-reveal>
          {consent?.external ? (
            <iframe title="Carte : Volailles d’Or à Bingerville" src={contact.mapEmbed} loading="lazy" referrerPolicy="no-referrer" />
          ) : (
            <div className="map-placeholder">
              <MapPin size={28} aria-hidden="true" />
              <p>La carte est fournie par OpenStreetMap. Elle ne s’affiche qu’avec votre accord.</p>
              <div>
                <button type="button" className="btn btn-primary" onClick={() => saveConsent(true)}>Afficher la carte</button>
                <button type="button" className="btn btn-link" onClick={openConsentPanel}>Mes préférences</button>
              </div>
            </div>
          )}
        </div>
        <a className="link" href={contact.mapUrl} target="_blank" rel="noreferrer">Ouvrir l’itinéraire dans OpenStreetMap <ArrowRight size={16} aria-hidden="true" /></a>
      </section>
    </>
  );
}
