import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from 'lucide-react';
import { CONTACT_INFO } from '@/lib/constants';
import logo from '@/assets/logo.png';

const navigation = {
  company: [
    { name: 'Accueil', href: '#hero' },
    { name: 'À propos', href: '#about' },
    { name: 'Partenaires', href: '#partners' },
    { name: 'Galerie', href: '#galerie' },      // ← Ajout ici
    { name: 'Contact', href: '#contact' }
  ],
  products: [
    { name: 'Poulets', href: '#products' },
    { name: 'Pintades', href: '#products' },
    { name: 'Dindes', href: '#products' },
    { name: 'Autres Volailles', href: '#products' }
  ],
  social: [
    { name: 'Facebook', icon: Facebook, href: 'https://web.facebook.com/volaillesdor' },
    { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/volailles_dor/' },
  ]
};

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Slogan */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Volailles d'Or" className="h-12 w-auto" />
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Volailles d'Or
              </span>
            </div>
            <p className="text-muted-foreground text-sm">
              L'excellence avicole en Côte d'Ivoire.
              Qualité, fraîcheur et service depuis plus de 10 ans.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Produits</h3>
            <ul className="space-y-2">
              {navigation.products.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">{CONTACT_INFO.email}</span>
              </li>
            </ul>

            <div className="flex gap-3">
              {navigation.social.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className="w-10 h-10 rounded-full bg-muted hover:bg-gradient-primary hover:text-white flex items-center justify-center transition-all group"
                    aria-label={item.name}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Volailles d'Or. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
