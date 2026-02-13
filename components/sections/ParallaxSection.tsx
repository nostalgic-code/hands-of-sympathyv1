"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FadeIn, ScrollRevealText, Marquee } from "../animations";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ParallaxSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 150]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [-5, 5]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [5, -5]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);

  const smoothY1 = useSpring(y1, { stiffness: 50, damping: 20 });
  const smoothY2 = useSpring(y2, { stiffness: 50, damping: 20 });

  return (
    <section ref={sectionRef} className="relative bg-[#7F1734] overflow-hidden py-32 lg:py-48">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* Marquee Text */}
      <div className="absolute top-8 left-0 right-0 overflow-hidden opacity-10">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-[180px] lg:text-[240px] font-bold text-white/20 mx-8 leading-none">
              HOS
            </span>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[70vh]">
          {/* Images with Parallax */}
          <div className="lg:col-span-5 relative h-[500px] lg:h-[600px]">
            {/* Image 1 */}
            <motion.div
              ref={image1Ref}
              style={{ y: smoothY1, rotate: rotate1 }}
              className="absolute top-0 left-0 w-[65%] z-20"
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.6 }}
                className="relative aspect-[3/4] rounded-3xl overflow-hidden
                          shadow-[0_32px_64px_rgba(0,0,0,0.4)]"
              >
                <img
                  src="https://images.unsplash.com/photo-1631898011050-48e13c158fe2?q=80&w=2070&auto=format&fit=crop"
                  alt="Therapy session"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#7F1734]/40 to-transparent" />
              </motion.div>
            </motion.div>

            {/* Image 2 */}
            <motion.div
              ref={image2Ref}
              style={{ y: smoothY2, rotate: rotate2 }}
              className="absolute bottom-0 right-0 w-[60%] z-10"
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.6 }}
                className="relative aspect-[4/5] rounded-3xl overflow-hidden
                          shadow-[0_32px_64px_rgba(0,0,0,0.3)]"
              >
                <img
                  src="https://images.unsplash.com/photo-1530047139082-5435ca3c4614?q=80&w=2070&auto=format&fit=crop"
                  alt="Peaceful moment"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#7F1734]/30" />
              </motion.div>
            </motion.div>

            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -right-4 top-1/4 z-30 bg-white rounded-2xl p-6 shadow-2xl"
            >
              <span className="block text-4xl font-light text-[#7F1734]">14+</span>
              <span className="text-sm text-[#6B6B6B]">Years Experience</span>
            </motion.div>
          </div>

          {/* Content */}
          <div ref={textRef} className="lg:col-span-7 lg:pl-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[#E8D8C5]/60 uppercase tracking-wider mb-6">
                <span className="w-8 h-px bg-[#E8D8C5]/40" />
                Our Philosophy
              </span>

              <h2 className="text-[#E8D8C5] text-4xl lg:text-5xl xl:text-6xl font-medium leading-[1.1] mb-8 tracking-tight">
                A shared experience calls for a shared solution
              </h2>

              <div className="space-y-6 text-[#E8D8C5]/70 text-lg lg:text-xl leading-relaxed">
                <p>
                  We believe community is a vital component on the road to recovery.
                  When you join Hands of Sympathy, you become part of a
                  recovery-focused group.
                </p>
                <p className="text-[#E8D8C5]/50">
                  Our experienced clinicians and behavior change specialists provide
                  evidence-based responses to your questions within 24 hours.
                </p>
              </div>

              {/* Stats Row */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex gap-12 mt-12 pt-8 border-t border-white/10"
              >
                {[
                  { value: "24h", label: "Response Time" },
                  { value: "100%", label: "Confidential" },
                  { value: "NHS", label: "Qualified" },
                ].map((stat, i) => (
                  <div key={i}>
                    <span className="block text-3xl font-light text-[#E8D8C5]">{stat.value}</span>
                    <span className="text-sm text-[#E8D8C5]/50">{stat.label}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L1440 120L1440 60C1200 20 960 0 720 0C480 0 240 20 0 60L0 120Z"
            fill="#FAFAF8"
          />
        </svg>
      </div>
    </section>
  );
}
