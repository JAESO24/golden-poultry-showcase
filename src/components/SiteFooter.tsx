import { Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import BrandMark from "@/components/BrandMark";
import { openConsentPanel } from "@/lib/consent";
import { contact, navLinks, socialLinks } from "@/lib/siteData";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell footer-top">
        <div className="footer-brand">
          <Link className="logo" to="/" aria-label="Volailles d’Or, accueil"><BrandMark /><span>Volailles d’Or</span></Link>
          <p className="footer-slogan">Vous servir de la volaille comme de l’Or.</p>
        </div>

        <div className="footer-col">
          <h2>Le site</h2>
          {navLinks.map((link) => <Link key={link.to} to={link.to}>{link.label}</Link>)}
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h2>Nous joindre</h2>
          {contact.phones.map((phone) => <a key={phone.digits} href={`tel:+${phone.digits}`}>{phone.display}</a>)}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{contact.street}<br />{contact.city}</span>
        </div>

        <div className="footer-col">
          <h2>Nous suivre</h2>
          <a href={socialLinks.facebook} target="_blank" rel="noreferrer"><Facebook size={16} aria-hidden="true" /> Facebook</a>
          <a href={socialLinks.instagram} target="_blank" rel="noreferrer"><Instagram size={16} aria-hidden="true" /> Instagram</a>
        </div>
      </div>

      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Volailles d’Or · Bingerville</span>
        <nav aria-label="Informations légales">
          <Link to="/mentions-legales">Mentions légales</Link>
          <Link to="/confidentialite">Confidentialité</Link>
          <button type="button" onClick={openConsentPanel}>Cookies</button>
        </nav>
      </div>
      <p className="footer-giant" aria-hidden="true">Volailles d’Or</p>
    </footer>
  );
}
