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
import { ArrowRight } from 'lucide-react';

export default function ExerciseCard({
  index,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  href,
  ctaLabel,
}) {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });

  // Scroll-linked subtle image parallax
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-14, 14]
  );

  // Mouse-responsive 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 180, damping: 24, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-3.5, 3.5]);

  const handleMouseMove = (event) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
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
    <motion.article
      ref={cardRef}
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
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      transition={{
        duration: 0.75,
        delay: index * 0.14,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col rounded-[20px] border border-[#163B70]/[0.09] bg-white p-3.5 sm:p-4 shadow-[0_18px_44px_-20px_rgba(22,59,112,0.12)] transition-shadow duration-300 hover:border-[#3478F6]/25 hover:shadow-[0_32px_68px_-20px_rgba(22,59,112,0.2)] will-change-transform"
    >
      {/* Inset photographic frame */}
      <div className="relative overflow-hidden rounded-[14px] bg-[#EEF4FF] aspect-[16/10]">
        <motion.div
          initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.08 }}
          animate={isInView ? { scale: 1 } : undefined}
          transition={{ duration: 1, delay: 0.1 + index * 0.14, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: imageY }}
          className="h-[112%] w-full -mt-[4%]"
        >
          <img
            src={image}
            alt={imageAlt}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04] select-none"
          />
        </motion.div>

        {/* Subtle atmospheric corner tag */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 rounded-full bg-white/90 px-3 py-1 backdrop-blur-sm border border-[#163B70]/10">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#163B70]">
            {eyebrow}
          </span>
        </div>
      </div>

      {/* Editorial text & CTA */}
      <div className="flex flex-1 flex-col justify-between px-2.5 pt-6 pb-3 sm:px-3.5 sm:pt-7 sm:pb-4">
        <div>
          <h3 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[#163B70]">
            {title}
          </h3>
          <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#172033]/75">
            {description}
          </p>
        </div>

        <div className="mt-7 pt-5 border-t border-[#163B70]/[0.07]">
          <motion.a
            href={href}
            whileTap={{ scale: 0.98 }}
            className="group/btn inline-flex items-center gap-2.5 rounded-full bg-[#EEF4FF] px-5 py-3 text-[14.5px] font-medium text-[#163B70] transition-colors duration-250 hover:bg-[#163B70] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] focus-visible:ring-offset-2"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4 text-[#3478F6] transition-all duration-250 group-hover/btn:translate-x-1 group-hover/btn:text-white" />
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}
