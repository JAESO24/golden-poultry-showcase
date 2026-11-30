import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { closeConsentPanel, openConsentPanel, saveConsent, useConsent, useConsentPanel } from "@/lib/consent";

export default function CookieConsent() {
  const consent = useConsent();
  const panelOpen = useConsentPanel();
  const [external, setExternal] = useState(consent?.external ?? false);

  useEffect(() => { if (panelOpen) setExternal(consent?.external ?? false); }, [panelOpen, consent]);

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") closeConsentPanel(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panelOpen]);

  if (panelOpen) {
    return (
      <div className="consent-backdrop" onClick={(event) => { if (event.target === event.currentTarget && consent) closeConsentPanel(); }}>
        <div className="consent-panel" role="dialog" aria-modal="true" aria-labelledby="consent-title">
          <h2 id="consent-title">Vos préférences</h2>
          <p>Vous pouvez changer d’avis à tout moment depuis le lien « Cookies » en bas de page.</p>

          <div className="consent-row">
            <div>
              <h3>Nécessaires</h3>
              <p>Retenir votre choix sur cette page. Rien d’autre, et rien n’est partagé.</p>
            </div>
            <span className="consent-always">Toujours actif</span>
          </div>

          <label className="consent-row">
            <div>
              <h3>Contenus externes</h3>
              <p>La carte OpenStreetMap de la page Contact. En l’affichant, votre navigateur contacte les serveurs d’OpenStreetMap.</p>
            </div>
            <input type="checkbox" className="switch" checked={external} onChange={(event) => setExternal(event.target.checked)} />
          </label>

          <div className="consent-row is-muted">
            <div>
              <h3>Mesure d’audience et publicité</h3>
              <p>Aucune. Ce site n’utilise ni statistiques de visite, ni pixel publicitaire.</p>
            </div>
          </div>

          <div className="consent-actions">
            <button type="button" className="btn btn-ghost" onClick={() => saveConsent(false)}>Tout refuser</button>
            <button type="button" className="btn btn-primary" onClick={() => saveConsent(external)}>Enregistrer</button>
          </div>
          <Link to="/confidentialite" className="consent-more" onClick={() => consent ? closeConsentPanel() : saveConsent(false)}>Lire la politique de confidentialité</Link>
        </div>
      </div>
    );
  }

  if (consent) return null;

  return (
    <div className="consent-banner" role="region" aria-label="Cookies">
      <p>
        <strong>Cookies :</strong> ni pub, ni pistage. Seule la carte OpenStreetMap de la page Contact demande votre accord. <Link to="/confidentialite">En savoir plus</Link>
      </p>
      <div className="consent-banner-actions">
        <button type="button" className="btn btn-link" onClick={openConsentPanel}>Personnaliser</button>
        <button type="button" className="btn btn-ghost" onClick={() => saveConsent(false)}>Refuser</button>
        <button type="button" className="btn btn-primary" onClick={() => saveConsent(true)}>Accepter</button>
      </div>
    </div>
  );
}
