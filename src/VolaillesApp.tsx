import { useLayoutEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import CookieConsent from "@/components/CookieConsent";
import ScrollMotion from "@/components/ScrollMotion";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import ContactPage from "@/pages/ContactPage";
import GalleryPage from "@/pages/GalleryPage";
import HomePage from "@/pages/HomePage";
import { MentionsPage, PrivacyPage } from "@/pages/LegalPages";
import MaisonPage from "@/pages/MaisonPage";
import NotFoundPage from "@/pages/NotFoundPage";
import ProductsPage from "@/pages/ProductsPage";
import RecipesPage from "@/pages/RecipesPage";
import ServicesPage from "@/pages/ServicesPage";
import "@fontsource/young-serif/400.css";
import "@fontsource-variable/figtree";
import "./site.css";

const titles: Record<string, string> = {
  "/": "Volailles d’Or — Vous servir de la volaille comme de l’Or",
  "/produits": "Nos produits — Volailles d’Or",
  "/maison": "La maison — Volailles d’Or",
  "/services": "Services aux éleveurs — Volailles d’Or",
  "/galerie": "Galerie — Volailles d’Or",
  "/recettes": "Recettes — Volailles d’Or",
  "/contact": "Contact — Volailles d’Or",
  "/mentions-legales": "Mentions légales — Volailles d’Or",
  "/confidentialite": "Confidentialité et cookies — Volailles d’Or",
};

function Layout() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    document.title = titles[pathname] ?? "Page introuvable — Volailles d’Or";
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#main">Aller au contenu</a>
      <SiteHeader />
      <main id="main" key={pathname} className="page">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/produits" element={<ProductsPage />} />
          <Route path="/maison" element={<MaisonPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/galerie" element={<GalleryPage />} />
          <Route path="/recettes" element={<RecipesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/mentions-legales" element={<MentionsPage />} />
          <Route path="/confidentialite" element={<PrivacyPage />} />
          <Route path="/catalogue" element={<Navigate to="/produits" replace />} />
          <Route path="/marque" element={<Navigate to="/maison" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <ScrollMotion />
      <SiteFooter />
      <CookieConsent />
    </>
  );
}

export default function VolaillesApp() {
  return <BrowserRouter><Layout /></BrowserRouter>;
}
