"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button, ArrowIcon } from "../ui";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface HeroProps {
  onOpenContact: () => void;
}

export function Hero({ onOpenContact }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current || !imageRef.current) return;

    const ctx = gsap.context(() => {
      // Simple parallax on image
      gsap.to(imageRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen overflow-hidden bg-[#FAFAF8]"
    >
      {/* Background Image - Layered behind content */}
      <div className="absolute inset-0">
        <div
          ref={imageRef}
          className="absolute top-0 right-0 w-full lg:w-[60%] h-[120%] -translate-y-[10%]"
        >
          <img
            src="https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?q=80&w=1887&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover"
            style={{ objectPosition: "center 30%" }}
          />
          {/* Gradient overlays for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAF8] via-[#FAFAF8]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAF8] via-transparent to-[#FAFAF8]/30" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center px-8 lg:px-16 xl:px-24 pt-32 pb-24">
        {/* Top Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <span className="text-[11px] font-medium text-[#7F1734] uppercase tracking-[0.3em]">
            Mental Health Support
          </span>
        </motion.div>

        {/* Main Headline */}
        <div className="max-w-4xl">
          <h1 className="text-[#1A1A1A] leading-[1.05] tracking-[-0.02em] mb-8">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.33, 1, 0.68, 1] }}
                className="block text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light"
              >
                Support with your
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.33, 1, 0.68, 1] }}
                className="block text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-[#7F1734]"
              >
                mental health
              </motion.span>
            </span>
          </h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-lg lg:text-xl text-[#6B6B6B] max-w-xl leading-relaxed font-light mb-12"
          >
            A service focusing on delivering interventions to support individuals
            who have mental health concerns.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-wrap items-center gap-6"
          >
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowIcon />}
              onClick={onOpenContact}
            >
              Begin Your Journey
            </Button>

            <div className="flex items-center gap-4 text-sm">
              <span className="text-[#7F1734] font-medium">BABCP</span>
              <span className="w-1 h-1 rounded-full bg-[#7F1734]/30" />
              <span className="text-[#7F1734] font-medium">NMC</span>
              <span className="w-1 h-1 rounded-full bg-[#7F1734]/30" />
              <span className="text-[#6B6B6B]">14+ Years</span>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-[10px] text-[#6B6B6B] uppercase tracking-[0.2em]">
              Scroll
            </span>
          </motion.div>
          <div className="w-px h-12 bg-gradient-to-b from-[#7F1734] to-transparent" />
        </motion.div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7F1734]/20 to-transparent" />
    </section>
  );
}