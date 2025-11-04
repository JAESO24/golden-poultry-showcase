import { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CONTACT_INFO } from '@/lib/constants';

export default function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}`, '_blank');
  };

  return (
    <>
      {/* WhatsApp Button */}
      <Button
        onClick={openWhatsApp}
        size="lg"
        className="fixed bottom-6 right-6 z-40 rounded-full w-14 h-14 bg-gradient-primary hover:opacity-90 text-white shadow-elegant animate-pulse-slow"
        aria-label="Contact WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          size="lg"
          variant="outline"
          className="fixed bottom-6 left-6 z-40 rounded-full w-14 h-14 border-primary hover:bg-primary hover:text-white shadow-card animate-fade-in"
          aria-label="Retour en haut"
        >
          <ArrowUp className="h-6 w-6" />
        </Button>
      )}
    </>
  );
}
