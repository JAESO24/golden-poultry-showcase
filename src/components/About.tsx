import { useState } from "react";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { motion, easeOut } from "framer-motion";
import { FaSeedling, FaLeaf, FaUsers } from "react-icons/fa";

import ImagePintade from "@/assets/Image-pintade.png";
import ImageDinde from "@/assets/Image-dinde.jpeg";
import aboutImage from "@/assets/about-image.jpg";
import founderSpeakingImage from "@/assets/founder-speaking.jpg";

// PDF IMPORTÉS
import PresentationPDF from "@/assets/presentation-vo.pdf";
import OrganigrammePDF from "@/assets/organigramme-volailles-d-or.pdf";

// Animations
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.8, ease: easeOut } },
};

const staggerChildren = {
  visible: { transition: { staggerChildren: 0.2 } },
};

const hoverEffect = {
  scale: 1.05,
  transition: { duration: 0.4, ease: easeOut },
};

export default function About() {
  return (
    <section id="about" className="py-14 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-12">
        <motion.div
          className="grid lg:grid-cols-2 gap-10 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerChildren}
        >
          {/* ===================== COLONNE GAUCHE (IMAGES) ===================== */}
          <motion.div
            className="relative flex flex-col items-center justify-center space-y-6"
            variants={fadeIn}
          >
            {/* Image principale */}
            <motion.div
              className="relative w-full rounded-3xl overflow-hidden shadow-xl"
              whileHover={hoverEffect}
            >
              <img
                src={aboutImage}
                alt="Volailles d'Or"
                className="w-full h-[360px] object-cover rounded-3xl"
              />
            </motion.div>

            {/* Galerie */}
            <div className="grid grid-cols-2 gap-6 w-full">
              <motion.div
                className="rounded-2xl overflow-hidden shadow-lg"
                variants={fadeIn}
                whileHover={hoverEffect}
              >
                <img
                  src={ImagePintade}
                  alt="Pintades"
                  className="w-full h-[220px] object-cover rounded-2xl"
                />
              </motion.div>

              <motion.div
                className="rounded-2xl overflow-hidden shadow-lg"
                variants={fadeIn}
                whileHover={hoverEffect}
              >
                <img
                  src={ImageDinde}
                  alt="Dindes"
                  className="w-full h-[220px] object-cover rounded-2xl"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* ===================== COLONNE DROITE (TEXTE) ===================== */}
          <motion.div className="space-y-6 text-center lg:text-left flex flex-col justify-center h-full">
            {/* TITRE */}
            <motion.div variants={fadeIn}>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                À propos de{" "}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Volailles d'Or
                </span>
              </h2>

              <p className="text-lg text-muted-foreground mt-3">
                Fondée à Abidjan en <strong>2017</strong> par{" "}
                <a
                  href="https://web.facebook.com/armelomar.mahzalet"
                  target="_blank"
                  className="font-bold text-primary"
                >
                  Armel Omar Mah Zalet
                </a>
                , Volailles d'Or est une entreprise pionnière dans la production
                de volailles fraîches, bio et halal.
              </p>
            </motion.div>

            {/* FONDATEUR */}
            <motion.div
              className="bg-card/60 backdrop-blur-md rounded-2xl p-5 shadow-md border border-border/40 flex items-center gap-5"
              variants={slideInLeft}
              whileHover={{ scale: 1.02 }}
            >
              <motion.img
                src={founderSpeakingImage}
                alt="Fondateur"
                className="w-20 h-20 rounded-full object-cover shadow-lg"
                whileHover={{ scale: 1.1 }}
              />

              <div>
                <h3 className="text-xl font-semibold text-primary">
                  Armel Omar Mah Zalet — Directeur Général
                </h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Visionnaire engagé, il modernise l’aviculture ivoirienne avec
                  rigueur et innovation.
                </p>
              </div>
            </motion.div>

            {/* QUI SOMMES-NOUS */}
            <motion.div variants={fadeIn} className="space-y-3">
              <h3 className="text-xl font-semibold text-primary">
                Qui sommes-nous ?
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Depuis <strong>2017</strong>, nous produisons des volailles de haute
                qualité pour les familles et les professionnels du pays.
              </p>
            </motion.div>

            {/* MISSION - VALEURS */}
            <motion.div variants={fadeIn} className="space-y-3">
              <h3 className="text-xl font-semibold text-primary">Notre Mission</h3>
              <p className="text-muted-foreground text-sm">
                Offrir des volailles saines, nutritives et élevées dans le respect
                des normes et du bien-être animal.
              </p>

              <h3 className="text-xl font-semibold text-primary mt-3">
                Nos Valeurs
              </h3>
              <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                <li>Qualité</li>
                <li>Durabilité</li>
                <li>Transparence</li>
                <li>Innovation</li>
                <li>Engagement social</li>
              </ul>
            </motion.div>

            {/* ===================== PDF EN MODALS ===================== */}
            <motion.div variants={fadeIn} className="space-y-3 pt-4">
              <h3 className="text-xl font-semibold text-primary text-center lg:text-left">
                Documents officiels
              </h3>

              <div className="flex flex-col md:flex-row justify-center lg:justify-start items-center gap-4">
                {/* Présentation */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Card className="p-5 w-64 shadow-lg text-center cursor-pointer hover:shadow-xl transition">
                      <p className="font-bold">Présentation Officielle</p>
                      <span className="text-primary text-sm">Voir le document</span>
                    </Card>
                  </DialogTrigger>

                  <DialogContent className="max-w-4xl h-[85vh] flex items-center justify-center">
                    <DialogHeader>
                      <DialogTitle>Présentation Officielle</DialogTitle>
                    </DialogHeader>

                    <iframe
                      src={PresentationPDF}
                      className="w-full h-full rounded-xl"
                    />
                  </DialogContent>
                </Dialog>

                {/* Organigramme */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Card className="p-5 w-64 shadow-lg text-center cursor-pointer hover:shadow-xl transition">
                      <p className="font-bold">Organigramme Officiel</p>
                      <span className="text-primary text-sm">Voir le document</span>
                    </Card>
                  </DialogTrigger>

                  <DialogContent className="max-w-4xl h-[85vh] flex items-center justify-center">
                    <DialogHeader>
                      <DialogTitle>Organigramme Officiel</DialogTitle>
                    </DialogHeader>

                    <iframe
                      src={OrganigrammePDF}
                      className="w-full h-full rounded-xl"
                    />
                  </DialogContent>
                </Dialog>
              </div>
            </motion.div>

            {/* ===================== STATISTIQUES ===================== */}
            <motion.div
              variants={fadeIn}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center mt-4"
            >
              {[
                { icon: <FaSeedling />, value: "+7", label: "Années d’expérience" },
                { icon: <FaLeaf />, value: "+2000", label: "Volailles / mois" },
                { icon: <FaUsers />, value: "+150", label: "Clients satisfaits" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center bg-white dark:bg-gray-900 shadow-sm rounded-2xl px-5 py-6 border"
                >
                  <div className="text-amber-500 text-3xl mb-2">{item.icon}</div>
                  <p className="font-bold text-2xl text-amber-600">{item.value}</p>
                  <p className="text-muted-foreground uppercase text-xs">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.p
              variants={fadeIn}
              className="text-center italic text-sm text-muted-foreground mt-6"
            >
              “Volailles d’Or — vous servir de la volaille comme de l’or.”
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
