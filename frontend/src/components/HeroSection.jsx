import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import HeroVisuals from './HeroVisuals';

const HEADLINE_LINES = [
  {
    key: 'line-1',
    content: (
      <>
        Maîtrisez le <span className="text-[#3478F6]">français.</span>
      </>
    ),
  },
  {
    key: 'line-2',
    content: (
      <>
        Réussissez <span className="text-[#3478F6]">le TCF.</span>
      </>
    ),
  },
];

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="accueil"
      className="px-6 pt-9 pb-12 sm:px-10 sm:pt-12 sm:pb-14 lg:px-16 lg:pt-14 lg:pb-16"
    >
      {/* Centered editorial header stack */}
      <div className="mx-auto max-w-4xl text-center">
        {/* 1. Editorial eyebrow label */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center justify-center gap-3"
        >
          <span className="h-[1.5px] w-7 bg-[#3478F6]" aria-hidden="true" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#163B70]/70">
            Préparation d’excellence · Test de Connaissance du Français
          </span>
          <span className="h-[1.5px] w-7 bg-[#3478F6]" aria-hidden="true" />
        </motion.div>

        {/* 2. Centered oversized headline */}
        <h1 className="mt-6 sm:mt-7 text-[clamp(2.6rem,5.2vw,5.15rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#163B70]">
          {HEADLINE_LINES.map((line, index) => (
            <span key={line.key} className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={
                  shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }
                }
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.78,
                  delay: 0.08 + index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line.content}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* 3–4. Centered supporting description & CTA buttons */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 sm:mt-7"
        >
          <p className="mx-auto max-w-[540px] text-[16px] sm:text-[17.5px] leading-[1.65] text-[#172033]/75">
            Préparez votre examen avec une méthode structurée, des exercices
            ciblés et un entraînement adapté à vos objectifs.
          </p>

          <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <motion.a
              href="#commencer"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#163B70] px-6 py-3.5 text-[14.5px] font-medium text-white shadow-[0_12px_28px_-8px_rgba(22,59,112,0.42)] transition-colors duration-250 hover:bg-[#3478F6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] focus-visible:ring-offset-2"
            >
              <span>Commencer ma préparation</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              href="#decouvrir"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="inline-flex items-center justify-center rounded-full border border-[#163B70]/15 bg-white px-6 py-3.5 text-[14.5px] font-medium text-[#163B70] transition-colors duration-200 hover:border-[#3478F6]/40 hover:bg-[#EEF4FF]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] focus-visible:ring-offset-2"
            >
              Découvrir la plateforme
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* 5. Immersive 3D photographic composition & editorial strip */}
      <HeroVisuals />
    </section>
  );
}
