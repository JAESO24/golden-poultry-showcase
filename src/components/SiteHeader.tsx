import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import BrandMark from "@/components/BrandMark";
import { contact, navLinks } from "@/lib/siteData";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 240 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const phone = contact.phones[0];

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}${hidden && !menuOpen ? " is-hidden" : ""}`}>
      <div className="header-inner">
        <Link className="logo" to="/" aria-label="Volailles d’Or, accueil">
          <BrandMark />
          <span>Volailles d’Or</span>
        </Link>

        <nav id="nav" className={`nav${menuOpen ? " is-open" : ""}`} aria-label="Navigation principale">
          {navLinks.map((link) => <NavLink key={link.to} to={link.to}>{link.label}</NavLink>)}
          <NavLink to="/contact" className="nav-contact">Contact</NavLink>
          <a className="nav-phone" href={`tel:+${phone.digits}`}><Phone size={16} aria-hidden="true" />{phone.display}</a>
        </nav>

        <a className="header-call" href={`tel:+${phone.digits}`}>
          <Phone size={15} aria-hidden="true" /><span>{phone.display}</span>
        </a>
        <button className={`burger${menuOpen ? " is-open" : ""}`} type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} aria-controls="nav">
          <i /><i />
        </button>
      </div>
    </header>
  );
}
