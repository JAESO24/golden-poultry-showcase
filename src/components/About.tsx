import { Card } from '@/components/ui/card';
import { motion, easeOut } from 'framer-motion';
import { FaSeedling, FaLeaf, FaUsers } from 'react-icons/fa';
import ImagePintade from '@/assets/Image-pintade.png';
import ImageDinde from '@/assets/Image-dinde.jpeg';
import aboutImage from '@/assets/about-image.jpg';
import founderSpeakingImage from '@/assets/founder-speaking.jpg';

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

// === STATS actualisées (si tu ne veux pas les importer de constants.ts)
const STATS = [
  { value: '+5', label: 'Années d’expérience' },
  { value: '+2000', label: 'Volailles élevées / mois' },
  { value: '+150', label: 'Clients satisfaits' },
];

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

            {/* Galerie d'images du fondateur */}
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
                  src={ImagePintade}
                  alt="Élevage de pintades à Volailles d'Or"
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
                  src={ImageDinde}
                  alt="Élevage de dindes à Volailles d'Or"
                  className="w-full h-[280px] object-cover rounded-2xl"
                  onError={(e) => { e.currentTarget.src = '/fallback-event.jpg'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* === COLONNE DROITE : Texte === */}
          <motion.div className="space-y-10">
            {/* Titre et présentation */}
            <motion.div variants={fadeIn}>
              <h2 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">
                À propos de{' '}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Volailles d'Or
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Fondée à Abidjan par <a href="https://web.facebook.com/armelomar.mahzalet" target="_blank" rel="noopener noreferrer"><strong>Armel Omar Mah Zalet</strong></a>,{' '}
                <strong>Volailles d'Or</strong> est une entreprise ivoirienne pionnière
                dans la production et la distribution de volailles fraîches et bio.
                Fidèle à sa devise <em>"Vous servir de la volaille comme de l'or"</em>,
                elle prône l’excellence, la durabilité et l’autonomie alimentaire locale.
              </p>
            </motion.div>

            {/* Bloc fondateur */}
            <motion.div
              className="bg-card/50 backdrop-blur-md rounded-2xl p-6 shadow-md border border-border/40 flex items-start gap-6"
              variants={slideInLeft}
              whileHover={{ scale: 1.02 }}
            >
              <motion.img
                src={founderSpeakingImage}
                alt="Armel Omar Mah Zalet avec casquette"
                className="w-24 h-24 rounded-full object-cover shadow-lg flex-shrink-0"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                onError={(e) => { e.currentTarget.src = '/fallback-avatar.jpg'; }}
              />
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">
                  <a href="https://web.facebook.com/armelomar.mahzalet" target="_blank" rel="noopener noreferrer">Armel Omar Mah Zalet</a> — Directeur Général
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Visionnaire et formateur reconnu, il s’investit dans le développement
                  d’une aviculture ivoirienne moderne. Sous sa direction, Volailles d’Or
                  a remporté plusieurs distinctions en 2024 pour l’innovation agricole
                  et l’excellence entrepreneuriale. Sa philosophie :
                  <em> "Servir la volaille comme de l’or, c’est honorer nos clients et notre terre."</em>
                </p>
              </div>
            </motion.div>

            {/* Qui sommes-nous ? */}
            <motion.div className="space-y-4" variants={fadeIn}>
              <h3 className="text-xl font-semibold mb-2 text-primary">Qui sommes-nous ?</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Créée en <strong>2019</strong> à Abidjan, <strong>Volailles d'Or</strong> œuvre depuis plus de <strong>5 ans</strong>
                pour transformer l’aviculture ivoirienne. Née de la passion d’un jeune entrepreneur,
                <a href="https://web.facebook.com/armelomar.mahzalet" target="_blank" rel="noopener noreferrer"><strong>Armel Omar Mah Zalet</strong></a>,
                pour l’agriculture moderne et durable, l’entreprise s’est donnée pour mission
                de révolutionner le secteur avicole en alliant <em>innovation, qualité</em> et <em>respect de l’environnement</em>.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Grâce à une équipe dynamique et à des partenariats solides avec des acteurs du monde agricole,
                Volailles d’Or contribue à renforcer la sécurité alimentaire et à promouvoir
                l’emploi des jeunes dans le domaine de l’élevage.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Aujourd’hui, Volailles d’Or s’impose comme une <strong>référence nationale</strong> dans la production
                et la distribution de volailles de qualité en Côte d’Ivoire.
              </p>
            </motion.div>

            {/* Mission & Valeurs */}
            <motion.div className="space-y-4" variants={fadeIn}>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">Notre Mission</h3>
                <p className="text-muted-foreground text-sm">
                  Offrir à chaque foyer ivoirien des volailles saines, nutritives et élevées
                  dans le respect du bien-être animal et des normes environnementales,
                  tout en soutenant la formation et l’insertion professionnelle des jeunes
                  dans le secteur agricole.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">Nos Valeurs</h3>
                <ul className="text-muted-foreground text-sm list-disc pl-5 space-y-1">
                  <li><strong>Qualité :</strong> Des produits frais, traçables et respectueux de la santé.</li>
                  <li><strong>Intégrité :</strong> Une transparence totale dans nos pratiques et partenariats.</li>
                  <li><strong>Durabilité :</strong> Une production responsable pour préserver nos ressources.</li>
                  <li><strong>Innovation :</strong> Des techniques modernes au service d’une aviculture performante.</li>
                  <li><strong>Engagement social :</strong> Valoriser les talents locaux et créer des opportunités pour la jeunesse.</li>
                </ul>
              </div>
            </motion.div>

            {/* Statistiques */}
            <motion.div
              variants={fadeIn}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-16 text-center w-full"
            >
              {[
                { icon: <FaSeedling />, value: "+5", label: "Années d’expérience" },
                { icon: <FaLeaf />, value: "+2000", label: "Volailles élevées / mois" },
                { icon: <FaUsers />, value: "+150", label: "Clients satisfaits" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col justify-center items-center bg-white dark:bg-gray-900 shadow-sm rounded-2xl p-8 w-full h-full border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow"
                >
                  <div className="text-amber-500 text-3xl mb-2">{item.icon}</div>
                  <p className="font-bold text-2xl text-amber-600">{item.value}</p>
                  <p className="text-muted-foreground uppercase text-xs md:text-sm tracking-wide">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* ===== PHRASE FINALE ===== */}
            <motion.p
              variants={fadeIn}
              className="text-center italic text-sm text-muted-foreground mt-10 md:mt-12"
            >
              “Volailles d’Or — vous servir de la volaille comme de l’or.”
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
