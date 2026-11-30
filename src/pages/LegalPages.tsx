import type { ReactNode } from "react";
import { openConsentPanel } from "@/lib/consent";
import { contact, founder } from "@/lib/siteData";

const UPDATED = "30 novembre 2026";

function Legal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="shell legal">
      <h1>{title}</h1>
      <p className="legal-date">Dernière mise à jour : {UPDATED}</p>
      {children}
    </article>
  );
}

export function MentionsPage() {
  return (
    <Legal title="Mentions légales">
      <h2>Éditeur du site</h2>
      <p>
        Volailles d’Or<br />
        {contact.street}, {contact.city}<br />
        Téléphone : {contact.phones.map((phone) => phone.display).join(" · ")}<br />
        E-mail : <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </p>
      <p className="legal-todo">Forme juridique, numéro RCCM et numéro de compte contribuable : à compléter.</p>

      <h2>Directeur de la publication</h2>
      <p>{founder.name}, {founder.role.toLowerCase()}.</p>

      <h2>Hébergement</h2>
      <p className="legal-todo">Nom, adresse et contact de l’hébergeur : à compléter.</p>

      <h2>Propriété intellectuelle</h2>
      <p>Les textes, photos, logos et documents de Volailles d’Or ne peuvent pas être réutilisés sans son accord écrit. Les recettes et leurs photos appartiennent à Coqivoire et renvoient vers son site. Les logos des partenaires restent la propriété de leurs titulaires.</p>

      <h2>Crédits</h2>
      <p>Polices Young Serif et Figtree (licence SIL Open Font), hébergées sur ce site. Carte © les contributeurs d’OpenStreetMap.</p>
    </Legal>
  );
}

export function PrivacyPage() {
  return (
    <Legal title="Confidentialité et cookies">
      <p className="legal-intro">En bref : ce site ne vous piste pas. Pas de statistiques de visite, pas de publicité, pas de compte à créer.</p>

      <h2>Qui est responsable ?</h2>
      <p>Volailles d’Or, {contact.street}, {contact.city}. Pour toute question : <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>

      <h2>Quelles données ?</h2>
      <p>Le site lui-même n’enregistre aucune donnée personnelle. Le formulaire de contact ne fait que préparer un e-mail dans votre propre messagerie : c’est vous qui l’envoyez. Quand vous nous écrivez ou nous appelez, nous utilisons vos coordonnées uniquement pour vous répondre et traiter votre demande, et nous ne les gardons que le temps nécessaire.</p>

      <h2>Cookies et stockage local</h2>
      <ul>
        <li><strong>Votre choix de cookies</strong> : enregistré dans votre navigateur (clé <code>vo-consent-v1</code>) pendant 6 mois, puis on vous redemande. Nécessaire, sans consentement.</li>
        <li><strong>Carte OpenStreetMap</strong> (page Contact) : chargée seulement si vous l’acceptez. Votre navigateur contacte alors les serveurs de la Fondation OpenStreetMap, qui reçoivent votre adresse IP. Voir <a href="https://osmfoundation.org/wiki/Privacy_Policy" target="_blank" rel="noreferrer">leur politique de confidentialité</a>.</li>
      </ul>
      <p><button type="button" className="btn btn-ghost" onClick={openConsentPanel}>Modifier mes choix</button></p>

      <h2>Liens externes</h2>
      <p>Les liens vers Facebook, Instagram ou Coqivoire vous emmènent sur des sites qui appliquent leurs propres règles.</p>

      <h2>Vos droits</h2>
      <p>Conformément à la loi n° 2013-450 du 19 juin 2013 relative à la protection des données à caractère personnel, vous pouvez demander l’accès, la rectification ou la suppression de vos données, ou vous opposer à leur traitement, en écrivant à <a href={`mailto:${contact.email}`}>{contact.email}</a>. Vous pouvez aussi saisir l’ARTCI, l’autorité ivoirienne de protection des données (<a href="https://www.artci.ci" target="_blank" rel="noreferrer">artci.ci</a>).</p>
    </Legal>
  );
}
