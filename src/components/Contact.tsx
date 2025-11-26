import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MapPin, Mail, Phone, Clock, Send } from 'lucide-react';
import { CONTACT_INFO } from '@/lib/constants';
import { useToast } from '@/hooks/use-toast';

// Remplace cette ligne :
import MapVolaillesDOr from '@/components/Map';
// ← C’est le composant que tu as validé juste avant (sans center/zoom)

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: 'Erreur',
        description: 'Veuillez remplir tous les champs obligatoires.',
        variant: 'destructive',
      });
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: 'Email invalide',
        description: 'Veuillez entrer une adresse email valide.',
        variant: 'destructive',
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:8080/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast({
          title: 'Message envoyé !',
          description: 'Nous avons bien reçu votre message. Nous vous répondrons rapidement.',
        });
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        toast({
          title: 'Échec de l’envoi',
          description: data.error || 'Une erreur est survenue.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Erreur réseau',
        description: 'Impossible de contacter le serveur. Réessayez plus tard.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Contactez-nous
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Notre équipe est à votre écoute
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* === Informations de contact + Carte === */}
          <div className="space-y-8">
            {[
              { icon: MapPin, title: 'Adresse', content: CONTACT_INFO.address },
              { icon: Phone, title: 'Téléphone & WhatsApp', content: CONTACT_INFO.phone },
              { icon: Mail, title: 'Email', content: CONTACT_INFO.email },
              { icon: Clock, title: 'Horaires', content: CONTACT_INFO.hours.weekdays },
            ].map(({ icon: Icon, title, content }) => (
              <Card key={title} className="p-6 bg-card/80 backdrop-blur border">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{title}</h3>
                    <p className="text-muted-foreground whitespace-pre-line">{content}</p>
                  </div>
                </div>
              </Card>
            ))}

            {/* CARTE CORRIGÉE : plus de props center/zoom → plus d’erreur */}
            <MapVolaillesDOr
              className="h-80 w-full rounded-xl shadow-2xl border overflow-hidden"
              markerText={`
                <strong>Volailles d'Or Holding</strong><br/>
                2089 Av. de M'Batto Bouaké<br/>
                Bingerville, Abidjan<br/>
                Côte d'Ivoire
              `}
            />
          </div>

          {/* === Formulaire de contact === */}
          <Card className="p-8 bg-card/80 backdrop-blur border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Nom complet *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Jean Dupont"
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="jean@example.com"
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="phone">Téléphone (optionnel)</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+225 07 00 00 00 00"
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="message">Votre message *</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Comment pouvons-nous vous aider ?"
                  required
                  rows={6}
                  className="mt-2 resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-primary hover:opacity-90 text-white font-medium"
                disabled={isLoading}
              >
                <Send className="mr-2 h-5 w-5" />
                {isLoading ? 'Envoi en cours...' : 'Envoyer le message'}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}