import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';

const STATS = [
  {
    title: '4 compétences évaluées.',
    detail: 'Compréhension orale et écrite, expression orale et écrite.',
  },
  {
    title: "Plusieurs formats d'entraînement.",
    detail: 'Modules ciblés et simulations en conditions réelles.',
  },
  {
    title: 'Un parcours adapté à vos objectifs.',
    detail: 'Progression structurée du niveau B1 jusqu’au niveau C2.',
  },
];

const COMPETENCY_CODES = [
  { code: 'CO', progress: 'w-full' },
  { code: 'CE', progress: 'w-4/5' },
  { code: 'EO', progress: 'w-3/4' },
  { code: 'EE', progress: 'w-5/6' },
];

export default function HeroVisuals() {
  const stageRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll-driven depth
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  // Scroll parallax & 3D tilt per layer
  const mainY = useTransform(smoothScroll, [0, 1], shouldReduceMotion ? [0, 0] : [-14, 14]);
  const mainScrollRotateX = useTransform(
    smoothScroll,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [2, -1.5]
  );

  const facadeY = useTransform(smoothScroll, [0, 1], shouldReduceMotion ? [0, 0] : [24, -32]);
  const facadeScrollRotateY = useTransform(
    smoothScroll,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-2.5, 2]
  );

  const louvreY = useTransform(smoothScroll, [0, 1], shouldReduceMotion ? [0, 0] : [16, -22]);
  const louvreScrollRotateY = useTransform(
    smoothScroll,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [2.5, -2]
  );

  const cardScrollY = useTransform(smoothScroll, [0, 1], shouldReduceMotion ? [0, 0] : [12, -18]);

  // Mouse-driven 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 160, damping: 24, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const mainMouseRotateX = useTransform(smoothMouseY, [-0.5, 0.5], [1.4, -1.4]);
  const mainMouseRotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-1.8, 1.8]);
  const mainRotateX = useTransform(
    [mainScrollRotateX, mainMouseRotateX],
    ([s, m]) => s + m
  );

  const facadeMouseRotateX = useTransform(smoothMouseY, [-0.5, 0.5], [3.5, -3.5]);
  const facadeMouseRotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-4, 4]);
  const facadeRotateY = useTransform(
    [facadeScrollRotateY, facadeMouseRotateY],
    ([s, m]) => s + m
  );
  const facadeShiftX = useTransform(smoothMouseX, [-0.5, 0.5], [-8, 8]);

  const louvreMouseRotateX = useTransform(smoothMouseY, [-0.5, 0.5], [3, -3]);
  const louvreMouseRotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-3.5, 3.5]);
  const louvreRotateY = useTransform(
    [louvreScrollRotateY, louvreMouseRotateY],
    ([s, m]) => s + m
  );
  const louvreShiftX = useTransform(smoothMouseX, [-0.5, 0.5], [6, -6]);

  const cardMouseRotateX = useTransform(smoothMouseY, [-0.5, 0.5], [4, -4]);
  const cardMouseRotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-4.5, 4.5]);
  const cardShiftX = useTransform(smoothMouseX, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (event) => {
    if (shouldReduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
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
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Aperçu visuel et structure de la préparation"
      className="mt-12 sm:mt-14 lg:mt-16"
    >
      {/* Immersive 3D layered photographic stage */}
      <div className="relative">
        {/* Layer 0: Main panoramic Paris photograph */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  transformPerspective: 1200,
                  y: mainY,
                  rotateX: mainRotateX,
                  rotateY: mainMouseRotateY,
                }
          }
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] bg-[#EEF4FF] aspect-[16/10] sm:aspect-[2/1] lg:aspect-[2.2/1] shadow-[0_24px_60px_-24px_rgba(22,59,112,0.18)] will-change-transform"
        >
          <motion.img
            src="/images/paris-seine.jpg"
            alt="Vue panoramique de Paris, de la Seine et du Pont Neuf bordés d'architecture haussmannienne"
            initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.07 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.15, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="h-[108%] w-full -mt-[2%] object-cover object-center select-none"
          />

          {/* Subtle bottom gradient for card legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#163B70]/25 via-transparent to-transparent"
          />
        </motion.div>

        {/* Layer 1: Secondary Haussmann architectural photograph (upper-right foreground) */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  transformPerspective: 1200,
                  y: facadeY,
                  x: facadeShiftX,
                  rotateX: facadeMouseRotateX,
                  rotateY: facadeRotateY,
                }
          }
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:block absolute -top-10 right-6 lg:-top-14 lg:right-10 z-20 w-[184px] lg:w-[220px] xl:w-[244px] rounded-[18px] bg-white p-1.5 shadow-[0_28px_64px_-16px_rgba(22,59,112,0.24)] ring-1 ring-[#163B70]/[0.07] will-change-transform"
        >
          <div className="overflow-hidden rounded-[13px] aspect-[3/4] bg-[#EEF4FF]">
            <img
              src="/images/paris-facade.jpg"
              alt="Façade parisienne haussmannienne baignée de lumière dorée"
              className="h-full w-full object-cover object-center select-none"
            />
          </div>
        </motion.div>

        {/* Layer 2: Secondary Louvre & arches architectural photograph (lower-right midground) */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  transformPerspective: 1200,
                  y: louvreY,
                  x: louvreShiftX,
                  rotateX: louvreMouseRotateX,
                  rotateY: louvreRotateY,
                }
          }
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 26, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block absolute -bottom-8 right-12 xl:right-16 z-20 w-[236px] xl:w-[272px] rounded-[18px] bg-white p-1.5 shadow-[0_26px_58px_-14px_rgba(22,59,112,0.22)] ring-1 ring-[#163B70]/[0.07] will-change-transform"
        >
          <div className="overflow-hidden rounded-[13px] aspect-[16/10] bg-[#EEF4FF]">
            <img
              src="/images/paris-louvre.jpg"
              alt="Façade du Louvre et arches de pierre le long de la Seine à Paris"
              className="h-full w-full object-cover object-center select-none"
            />
          </div>
        </motion.div>

        {/* Layer 3: Floating TCF preparation information card */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  transformPerspective: 1200,
                  y: cardScrollY,
                  x: cardShiftX,
                  rotateX: cardMouseRotateX,
                  rotateY: cardMouseRotateY,
                }
          }
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 sm:mt-0 sm:absolute sm:bottom-6 sm:left-6 lg:bottom-8 lg:left-8 z-30 w-full sm:w-[286px] rounded-2xl border border-[#163B70]/10 bg-white/95 p-4 sm:p-5 backdrop-blur-md shadow-[0_24px_52px_-14px_rgba(22,59,112,0.2)] will-change-transform"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3478F6]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3478F6]" />
              Parcours TCF
            </span>
            <span className="text-[11px] font-medium text-[#172033]/55">
              Niveaux B1 – C2
            </span>
          </div>

          <p className="mt-2 text-[15px] font-semibold tracking-tight text-[#163B70]">
            Entraînement calibré par compétence
          </p>

          <div className="mt-3.5 grid grid-cols-4 gap-2">
            {COMPETENCY_CODES.map((item) => (
              <div key={item.code} className="space-y-1.5">
                <div className="h-1 w-full overflow-hidden rounded-full bg-[#EEF4FF]">
                  <div className={`h-full rounded-full bg-[#3478F6] ${item.progress}`} />
                </div>
                <p className="text-[10px] font-medium tracking-wider text-[#172033]/60">
                  {item.code}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Mobile secondary architectural photos */}
        <div className="mt-4 grid grid-cols-2 gap-3 md:hidden">
          <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-[#EEF4FF]">
            <img
              src="/images/paris-facade.jpg"
              alt="Façade parisienne haussmannienne baignée de lumière dorée"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-[#EEF4FF]">
            <img
              src="/images/paris-louvre.jpg"
              alt="Façade du Louvre et arches de pierre le long de la Seine à Paris"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Understated editorial statistics strip */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.74, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 lg:mt-16 border-t border-[#163B70]/10 pt-7 sm:pt-8"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8 lg:gap-12">
          {STATS.map((stat, index) => (
            <div key={stat.title} className="flex items-start gap-3.5">
              <span className="mt-0.5 font-serif text-[13px] italic text-[#3478F6] select-none">
                0{index + 1}
              </span>
              <div>
                <h2 className="text-[15px] font-semibold tracking-tight text-[#163B70]">
                  {stat.title}
                </h2>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#172033]/65">
                  {stat.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
