import { useRef } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight, Clock, ShieldCheck, BarChart3 } from 'lucide-react';

const FEATURES = [
  { icon: Clock, label: 'Temps limité' },
  { icon: ShieldCheck, label: 'Conditions réelles' },
  { icon: BarChart3, label: 'Résultats détaillés' },
];

const SAMPLE_OPTIONS = [
  { key: 'A', text: 'Une réforme progressive des transports urbains', active: false },
  { key: 'B', text: 'Un renforcement des initiatives culturelles locales', active: true },
  { key: 'C', text: 'La création de nouveaux pôles universitaires', active: false },
  { key: 'D', text: "L'extension des horaires des bibliothèques", active: false },
];

const QUESTION_PILLS = [
  { num: 11, state: 'done' },
  { num: 12, state: 'done' },
  { num: 13, state: 'done' },
  { num: 14, state: 'current' },
  { num: 15, state: 'upcoming' },
  { num: 16, state: 'upcoming' },
];

export default function TestSimulationSection() {
  const sectionRef = useRef(null);
  const previewStageRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const isTextInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const isPreviewInView = useInView(previewStageRef, { once: true, amount: 0.2 });

  // Scroll-linked parallax & subtle 3D depth
  const { scrollYProgress } = useScroll({
    target: previewStageRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  const sheetScrollY = useTransform(
    smoothScroll,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [16, -16]
  );
  const sheetScrollRotateX = useTransform(
    smoothScroll,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [2, -1.5]
  );
  const timerScrollY = useTransform(
    smoothScroll,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [26, -28]
  );

  // Mouse-responsive 3D tilt on the preview stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 160, damping: 24, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const sheetMouseRotateX = useTransform(smoothMouseY, [-0.5, 0.5], [2.4, -2.4]);
  const sheetMouseRotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-3, 3]);
  const sheetRotateX = useTransform(
    [sheetScrollRotateX, sheetMouseRotateX],
    ([s, m]) => s + m
  );

  const timerMouseRotateX = useTransform(smoothMouseY, [-0.5, 0.5], [4, -4]);
  const timerMouseRotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-4.5, 4.5]);
  const timerShiftX = useTransform(smoothMouseX, [-0.5, 0.5], [-9, 9]);

  const handleMouseMove = (event) => {
    if (shouldReduceMotion || !previewStageRef.current) return;
    const rect = previewStageRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="test-conditions-reelles"
      aria-labelledby="simulation-heading"
      className="border-t border-[#163B70]/[0.08] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
        {/* Left column: Editorial copy, indicators & CTA */}
        <div className="lg:col-span-5">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={isTextInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3"
          >
            <span className="h-[1.5px] w-7 bg-[#3478F6]" aria-hidden="true" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#163B70]/70">
              SIMULATION DU TCF
            </span>
          </motion.div>

          <motion.h2
            id="simulation-heading"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={isTextInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#163B70]"
          >
            Prêt à relever{' '}
            <span className="text-[#3478F6]">le défi ?</span>
          </motion.h2>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={isTextInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-[460px] text-[16px] sm:text-[17px] leading-[1.65] text-[#172033]/75"
          >
            Mettez vos connaissances à l&apos;épreuve avec un test blanc
            chronométré, conçu pour reproduire les conditions réelles du TCF.
          </motion.p>

          {/* Three understated feature indicators */}
          <motion.ul
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={isTextInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#163B70]/[0.08] pt-6"
          >
            {FEATURES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#163B70]/85"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#EEF4FF] text-[#3478F6] transition-colors duration-200 group-hover:bg-[#3478F6] group-hover:text-white">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{label}</span>
              </li>
            ))}
          </motion.ul>

          {/* Main CTA */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={isTextInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            <motion.a
              href="/preparation/test-blanc"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#163B70] px-6 py-3.5 text-[14.5px] font-medium text-white shadow-[0_12px_28px_-8px_rgba(22,59,112,0.42)] transition-colors duration-250 hover:bg-[#3478F6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] focus-visible:ring-offset-2"
            >
              <span>Commencer le test blanc</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </div>

        {/* Right column: Illustrative 3D mock examination preview */}
        <div
          ref={previewStageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="lg:col-span-7 relative"
        >
          {/* Pale-blue architectural backdrop */}
          <div className="relative rounded-[22px] bg-[#EEF4FF]/70 p-4 sm:p-7 lg:p-8">
            {/* Main exam sheet */}
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      transformPerspective: 1200,
                      y: sheetScrollY,
                      rotateX: sheetRotateX,
                      rotateY: sheetMouseRotateY,
                    }
              }
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              animate={isPreviewInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-[18px] border border-[#163B70]/[0.09] bg-white p-5 sm:p-7 shadow-[0_24px_60px_-22px_rgba(22,59,112,0.16)] will-change-transform"
            >
              {/* Exam header bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#163B70]/[0.08]">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#3478F6]" />
                  <span className="text-[12.5px] font-semibold tracking-tight text-[#163B70]">
                    Session TCF · Test blanc
                  </span>
                </div>
                <span className="rounded-full bg-[#EEF4FF] px-3 py-1 text-[11.5px] font-semibold tabular-nums text-[#163B70]">
                  Question 14 / 39
                </span>
              </div>

              {/* Progress indicator */}
              <div className="mt-4">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EEF4FF]">
                  <motion.div
                    initial={shouldReduceMotion ? { width: '36%' } : { width: '0%' }}
                    animate={isPreviewInView ? { width: '36%' } : undefined}
                    transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-[#3478F6]"
                  />
                </div>
              </div>

              {/* Illustrative question prompt */}
              <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3478F6]">
                  Compréhension écrite · Extrait d&apos;article
                </p>
                <p className="mt-2 text-[15px] sm:text-[16px] font-medium leading-[1.55] text-[#163B70]">
                  Selon l&apos;auteur, quel est l&apos;objectif principal de cette
                  nouvelle mesure municipale ?
                </p>
              </div>

              {/* Illustrative answer choices */}
              <div className="mt-5 space-y-2.5">
                {SAMPLE_OPTIONS.map((option) => (
                  <div
                    key={option.key}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-[13.5px] transition-colors duration-200 ${
                      option.active
                        ? 'border-[#3478F6]/40 bg-[#EEF4FF]/70 text-[#163B70] font-medium'
                        : 'border-[#163B70]/[0.08] bg-white text-[#172033]/75 hover:border-[#3478F6]/25 hover:bg-[#EEF4FF]/30'
                    }`}
                  >
                    <span
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11.5px] font-semibold ${
                        option.active
                          ? 'bg-[#3478F6] text-white'
                          : 'bg-[#EEF4FF] text-[#163B70]/75'
                      }`}
                    >
                      {option.key}
                    </span>
                    <span className="leading-snug">{option.text}</span>
                  </div>
                ))}
              </div>

              {/* Question navigation indicators */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#163B70]/[0.07]">
                <div className="flex items-center gap-1.5">
                  {QUESTION_PILLS.map((pill) => (
                    <span
                      key={pill.num}
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-[11.5px] font-semibold tabular-nums transition-transform duration-200 hover:-translate-y-0.5 ${
                        pill.state === 'current'
                          ? 'bg-[#3478F6] text-white shadow-[0_6px_14px_-4px_rgba(52,120,246,0.5)]'
                          : pill.state === 'done'
                          ? 'bg-[#163B70]/10 text-[#163B70]'
                          : 'bg-[#EEF4FF] text-[#172033]/45'
                      }`}
                    >
                      {pill.num}
                    </span>
                  ))}
                </div>
                <span className="text-[11.5px] font-medium text-[#172033]/50">
                  Épreuve chronométrée
                </span>
              </div>
            </motion.div>

            {/* Floating countdown timer element */}
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      transformPerspective: 1200,
                      y: timerScrollY,
                      x: timerShiftX,
                      rotateX: timerMouseRotateX,
                      rotateY: timerMouseRotateY,
                    }
              }
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
              animate={isPreviewInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
              transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 sm:mt-0 sm:absolute sm:-top-5 sm:right-6 lg:-top-6 lg:right-8 z-20 inline-flex items-center gap-3.5 rounded-2xl border border-[#163B70]/10 bg-white/95 px-4 py-3 backdrop-blur-md shadow-[0_22px_50px_-14px_rgba(22,59,112,0.22)] will-change-transform"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#3478F6]">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3478F6]" />
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#172033]/55">
                    Temps restant
                  </span>
                </div>
                <p className="mt-0.5 text-[18px] font-semibold tracking-tight tabular-nums text-[#163B70]">
                  01 : 14 : 38
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
