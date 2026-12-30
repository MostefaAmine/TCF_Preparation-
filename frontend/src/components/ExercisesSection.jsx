import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import ExerciseCard from './ExerciseCard';

const EXERCISE_CATEGORIES = [
  {
    eyebrow: '01 · Écoute',
    title: 'Compréhension orale',
    description:
      'Écoutez, comprenez et développez votre capacité à analyser les messages oraux.',
    image: '/images/comprehension-orale.jpg',
    imageAlt:
      "Casque audio posé sur des cahiers d'étude pour la préparation à la compréhension orale",
    href: '/preparation/oral',
    ctaLabel: "Commencer l'entraînement",
  },
  {
    eyebrow: '02 · Lecture',
    title: 'Compréhension écrite',
    description:
      'Lisez, analysez et améliorez votre compréhension des textes français.',
    image: '/images/comprehension-ecrite.jpg',
    imageAlt:
      'Livre et carnet ouverts sur une table de lecture pour la compréhension écrite',
    href: '/preparation/ecrite',
    ctaLabel: "Commencer l'entraînement",
  },
];

export default function ExercisesSection() {
  const headerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isHeaderInView = useInView(headerRef, { once: true, amount: 0.3 });

  return (
    <section
      id="preparation"
      aria-labelledby="exercises-heading"
      className="border-t border-[#163B70]/[0.08] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
    >
      {/* Section heading */}
      <motion.div
        ref={headerRef}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        animate={isHeaderInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl"
      >
        <div className="inline-flex items-center gap-3">
          <span className="h-[1.5px] w-7 bg-[#3478F6]" aria-hidden="true" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#163B70]/70">
            VOTRE PRÉPARATION
          </span>
        </div>

        <h2
          id="exercises-heading"
          className="mt-5 text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#163B70]"
        >
          Choisissez votre{' '}
          <span className="text-[#3478F6]">entraînement.</span>
        </h2>

        <p className="mt-4 text-[16px] sm:text-[17.5px] leading-[1.65] text-[#172033]/75">
          Développez vos compétences et préparez-vous au TCF à votre rythme.
        </p>
      </motion.div>

      {/* Two equal-weight exercise cards */}
      <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-10">
        {EXERCISE_CATEGORIES.map((category, index) => (
          <ExerciseCard key={category.href} index={index} {...category} />
        ))}
      </div>
    </section>
  );
}
