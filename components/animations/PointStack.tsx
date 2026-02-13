"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface PointData {
  id: string | number;
  label: string;
  value?: string;
  description?: string;
  accent?: string;
}

interface PointStackProps {
  points: PointData[];
  className?: string;
}

interface StackPointProps {
  point: PointData;
  index: number;
}

function StackPoint({ point, index }: StackPointProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 300, damping: 30 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const rotateX = useTransform(ySpring, [-50, 50], [5, -5]);
  const rotateY = useTransform(xSpring, [-50, 50], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.1);
    y.set((e.clientY - centerY) * 0.1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      whileTap={{ scale: 0.98 }}
      style={{
        position: "sticky",
        top: `${100 + index * 70}px`,
        zIndex: 10 + index,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        backgroundColor: "#ffffff",
      }}
      className="cursor-pointer rounded-2xl"
    >
      <div 
        className="relative bg-white rounded-2xl p-8 lg:p-10
                   border border-[rgba(0,0,0,0.06)]
                   shadow-[0_8px_32px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.04)]
                   hover:shadow-[0_20px_60px_rgba(127,23,52,0.12),0_8px_24px_rgba(0,0,0,0.08)]
                   transition-shadow duration-500"
      >
        {/* Index Indicator */}
        <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 
                       bg-[#7F1734] rounded-full flex items-center justify-center
                       text-[#E8D8C5] text-sm font-medium
                       shadow-lg">
          {String(index + 1).padStart(2, "0")}
        </div>

        <div className="flex items-start justify-between gap-8">
          <div className="flex-1">
            {point.value && (
              <span className="block text-5xl lg:text-6xl font-light text-[#7F1734] mb-2 tracking-tight">
                {point.value}
              </span>
            )}
            <h3 className="text-xl lg:text-2xl font-medium text-[#1A1A1A] mb-3">
              {point.label}
            </h3>
            {point.description && (
              <p className="text-[#6B6B6B] leading-relaxed max-w-xl">
                {point.description}
              </p>
            )}
          </div>

          {/* Decorative Element */}
          <motion.div
            initial={{ rotate: 0 }}
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.4 }}
            className="w-12 h-12 rounded-xl bg-[#7F1734]/5 flex items-center justify-center
                      text-[#7F1734] flex-shrink-0"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                    d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.div>
        </div>

        {/* Accent Line */}
        <motion.div 
          className="absolute bottom-0 left-8 right-8 h-0.5 bg-gradient-to-r from-[#7F1734] to-transparent"
          initial={{ scaleX: 0, originX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </motion.div>
  );
}

export function PointStack({ points, className = "" }: PointStackProps) {
  return (
    <div className={`relative ${className}`}>
      <div className="w-full max-w-4xl mx-auto px-6 py-12">
        <div className="flex flex-col gap-6">
          {points.map((point, index) => (
            <StackPoint
              key={point.id}
              point={point}
              index={index}
            />
          ))}
        </div>
      </div>
      {/* Spacer to allow cards to stack properly */}
      <div style={{ height: `${points.length * 40}px` }} />
    </div>
  );
}

// Horizontal Stacking Variant
interface HorizontalStackProps {
  points: PointData[];
  className?: string;
}

export function HorizontalStack({ points, className = "" }: HorizontalStackProps) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <div className="flex items-center gap-8 px-12 py-8" style={{ minWidth: 'max-content' }}>
        {points.map((point, index) => (
          <HorizontalPoint key={point.id} point={point} index={index} />
        ))}
      </div>
    </div>
  );
}

function HorizontalPoint({ point, index }: { point: PointData; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      whileHover={{ y: -12, scale: 1.02 }}
      className="flex-shrink-0 w-[400px] lg:w-[500px]"
    >
      <div className="relative bg-white rounded-3xl p-10 
                     border border-[rgba(0,0,0,0.06)]
                     shadow-[0_8px_32px_rgba(0,0,0,0.06)]
                     hover:shadow-[0_24px_64px_rgba(127,23,52,0.1)]
                     transition-all duration-500">
        <span className="absolute top-6 right-6 text-8xl font-light text-[#7F1734]/10">
          {String(index + 1).padStart(2, "0")}
        </span>

        {point.value && (
          <span className="block text-4xl font-light text-[#7F1734] mb-4">
            {point.value}
          </span>
        )}
        <h3 className="text-2xl font-medium text-[#1A1A1A] mb-4 relative z-10">
          {point.label}
        </h3>
        {point.description && (
          <p className="text-[#6B6B6B] leading-relaxed relative z-10">
            {point.description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
