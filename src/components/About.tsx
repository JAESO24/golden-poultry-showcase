import { Card } from '@/components/ui/card';
import { STATS } from '@/lib/constants';
import { motion, easeOut } from 'framer-motion';
import aboutImage from '@/assets/about-image.jpg';
import founderOfficeImage from '@/assets/founder-office.jpg'; // mur jaune (photo de profil)
import founderSpeakingImage from '@/assets/founder-speaking.jpg';
import founderEventImage from '@/assets/founder-event.jpg';

// Variantes d’animation
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: easeOut } },
};

const staggerChildren = {
  visible: { transition: { staggerChildren: 0.2 } },
};

// Animation survol image
const hoverEffect = {
  scale: 1.05,
  transition: { duration: 0.4, ease: easeOut },
};

export default function About() {
  return (
    <section id="about" className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-12">
        <motion.div
          className="grid lg:grid-cols-2 gap-16 items-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerChildren}
        >
          {/* === COLONNE GAUCHE : Images === */}
          <motion.div
            className="relative space-y-6 flex flex-col items-center justify-center"
            variants={fadeIn}
          >
            {/* Image principale */}
            <motion.div
              className="relative w-full rounded-3xl overflow-hidden shadow-2xl"
              whileHover={hoverEffect}
            >
              <img
                src={aboutImage}
                alt="Ferme Volailles d'Or à Abidjan, Côte d'Ivoire"
                className="w-full h-[420px] object-cover rounded-3xl"
                onError={(e) => { e.currentTarget.src = '/fallback-farm.jpg'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </motion.div>

            {/* Galerie d'images du fondateur (agrandies, sans mur jaune) */}
            <motion.div
              className="grid grid-cols-2 gap-6 w-full"
              variants={staggerChildren}
            >
              <motion.div
                className="relative overflow-hidden rounded-2xl shadow-lg"
                variants={fadeIn}
                whileHover={hoverEffect}
              >
                <img
                  src={founderSpeakingImage}
                  alt="Armel Omar Mah Zalet en conférence sur l'aviculture"
                  className="w-full h-[280px] object-cover rounded-2xl"
                  onError={(e) => { e.currentTarget.src = '/fallback-event.jpg'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </motion.div>

              <motion.div
                className="relative overflow-hidden rounded-2xl shadow-lg"
                variants={fadeIn}
                whileHover={hoverEffect}
              >
                <img
                  src={founderEventImage}
                  alt="Armel Omar Mah Zalet lors d'une visite terrain"
                  className="w-full h-[280px] object-cover rounded-2xl"
                  onError={(e) => { e.currentTarget.src = '/fallback-event.jpg'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* === COLONNE DROITE : Texte === */}
          <div className="space-y-10">
            {/* Titre et présentation */}
            <motion.div variants={fadeIn}>
              <h2 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">
                À propos de{' '}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Volailles d'Or
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Fondée à Abidjan par <strong>Armel Omar Mah Zalet</strong>,{' '}
                <strong>Volailles d'Or</strong> est une entreprise ivoirienne pionnière dans la
                production et la distribution de volailles fraîches et bio.
                Fidèle à sa devise <em>"Vous servir de la volaille comme de l'or"</em>,
                elle prône l’excellence, la durabilité et l’autonomie alimentaire locale.
              </p>
            </motion.div>

            {/* Bloc fondateur avec image du mur jaune */}
            <motion.div
              className="bg-card/50 backdrop-blur-md rounded-2xl p-6 shadow-md border border-border/40 flex items-start gap-6"
              variants={slideInLeft}
              whileHover={{ scale: 1.02 }}
            >
              <motion.img
                src={founderOfficeImage}
                alt="Armel Omar Mah Zalet au bureau, mur jaune"
                className="w-24 h-24 rounded-full object-cover shadow-lg flex-shrink-0"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                onError={(e) => { e.currentTarget.src = '/fallback-avatar.jpg'; }}
              />
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">
                  Armel Omar Mah Zalet — Directeur Général
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Visionnaire et formateur reconnu, il s’investit dans le développement d’une aviculture
                  ivoirienne moderne. Sous sa direction, Volailles d’Or a remporté plusieurs distinctions
                  en 2024 pour l’innovation agricole et l’excellence entrepreneuriale.
                  Sa philosophie : <em>"Servir la volaille comme de l’or, c’est honorer nos clients et notre terre."</em>
                </p>
              </div>
            </motion.div>

            {/* Mission & Valeurs */}
            <motion.div className="space-y-4" variants={fadeIn}>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">Notre Mission</h3>
                <p className="text-muted-foreground text-sm">
                  Offrir des volailles bio d’excellence à Abidjan et dans tout le pays,
                  tout en formant la jeunesse ivoirienne aux bonnes pratiques d’élevage durable.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">Nos Valeurs</h3>
                <p className="text-muted-foreground text-sm">
                  Qualité, intégrité, durabilité et innovation — chaque produit Volailles d’Or
                  incarne ces principes, du poulailler à votre table.
                </p>
              </div>
            </motion.div>

            {/* Statistiques */}
            <motion.div className="grid grid-cols-3 gap-4" variants={fadeIn}>
              {STATS.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="p-5 text-center bg-card/60 backdrop-blur-sm border border-border/40 rounded-xl shadow-sm">
                    <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
