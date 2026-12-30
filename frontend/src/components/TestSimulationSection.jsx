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

export default function TestSimulationSection() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // Scroll-linked subtle parallax on the photograph
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-14, 14]
  );

  // Subtle mouse-responsive 3D tilt on the photograph
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 170, damping: 24, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [2.5, -2.5]);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-3, 3]);

  const handleMouseMove = (event) => {
    if (shouldReduceMotion || !photoRef.current) return;
    const rect = photoRef.current.getBoundingClientRect();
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
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        {/* Left column: Clean editorial photograph with 3D depth */}
        <div className="lg:col-span-6">
          <motion.div
            ref={photoRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={
              shouldReduceMotion
                ? undefined
                : {
                    transformPerspective: 1200,
                    rotateX,
                    rotateY,
                  }
            }
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-[20px] border border-[#163B70]/[0.08] bg-[#EEF4FF] aspect-[4/3] shadow-[0_24px_60px_-22px_rgba(22,59,112,0.16)] will-change-transform"
          >
            <motion.div
              initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.07 }}
              animate={isInView ? { scale: 1 } : undefined}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              style={{ y: imageY }}
              className="h-[112%] w-full -mt-[4%]"
            >
              <img
                src="/images/test-simulation.jpg"
                alt="Candidat préparant le test blanc du TCF dans des conditions d'examen"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] select-none"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Right column: Editorial content, cobalt rule, indicators & CTA */}
        <div className="lg:col-span-6 lg:pl-4">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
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
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#163B70]"
          >
            Prêt à relever{' '}
            <span className="text-[#3478F6]">le défi ?</span>
          </motion.h2>

          {/* Subtle editorial cobalt accent bar */}
          <motion.div
            initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : undefined}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 h-[2px] w-14 origin-left rounded-full bg-[#3478F6]"
            aria-hidden="true"
          />

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-[500px] text-[16px] sm:text-[17px] leading-[1.68] text-[#172033]/75"
          >
            Mettez vos connaissances à l&apos;épreuve avec un test blanc
            chronométré, conçu pour reproduire les conditions réelles du TCF.
          </motion.p>

          {/* Three understated feature indicators */}
          <motion.ul
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"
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
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            <motion.a
              href="/preparation/test-blanc"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#163B70] px-7 py-3.5 text-[14.5px] font-medium text-white shadow-[0_12px_28px_-8px_rgba(22,59,112,0.42)] transition-colors duration-250 hover:bg-[#3478F6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] focus-visible:ring-offset-2"
            >
              <span>Commencer le test blanc</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
