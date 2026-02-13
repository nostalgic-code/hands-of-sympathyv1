"use client";

import { motion } from "framer-motion";
import { Button, ArrowIcon } from "../ui";
import { FadeIn } from "../animations";

interface CTASectionProps {
  onOpenContact: () => void;
}

export function CTASection({ onOpenContact }: CTASectionProps) {
  return (
    <section className="relative bg-white overflow-hidden py-32 lg:py-48">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full
                       bg-gradient-to-br from-[#7F1734]/8 to-transparent blur-3xl" />
        <div className="absolute -bottom-1/4 -right-1/4 w-[500px] h-[500px] rounded-full
                       bg-gradient-to-tl from-[#7F1734]/10 to-transparent blur-3xl" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Label */}
          <FadeIn>
            <span className="inline-flex items-center gap-3 mb-8">
              <span className="w-12 h-px bg-[#7F1734]" />
              <span className="text-sm font-medium text-[#7F1734] uppercase tracking-[0.2em]">
                Start Your Journey
              </span>
              <span className="w-12 h-px bg-[#7F1734]" />
            </span>
          </FadeIn>

          {/* Main Heading */}
          <FadeIn delay={0.1}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-[#1A1A1A] 
                          leading-[1.1] tracking-tight mb-8">
              Ready to take the first step toward{" "}
              <span className="relative inline-block text-[#7F1734]">
                better health
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3"
                  viewBox="0 0 200 12"
                  fill="none"
                >
                  <motion.path
                    d="M2 10C50 2 150 2 198 10"
                    stroke="#7F1734"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </svg>
              </span>
              ?
            </h2>
          </FadeIn>

          {/* Description */}
          <FadeIn delay={0.2}>
            <p className="text-xl lg:text-2xl text-[#4A4A4A] max-w-2xl mx-auto mb-12 leading-relaxed font-light">
              Our team is here to support you with compassionate, 
              evidence-based care tailored to your unique needs.
            </p>
          </FadeIn>

          {/* CTA Buttons */}
          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowIcon />}
                onClick={onOpenContact}
              >
                Request a Call
              </Button>
              <Button variant="secondary" size="lg">
                View Our Approach
              </Button>
            </div>
          </FadeIn>

          {/* Trust Indicators */}
          <FadeIn delay={0.4}>
            <div className="flex flex-wrap justify-center gap-8 mt-16 pt-8 border-t border-[rgba(0,0,0,0.08)]">
              {[
                { icon: "✓", text: "Confidential Sessions" },
                { icon: "✓", text: "BABCP Accredited" },
                { icon: "✓", text: "24h Response Time" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-[#4A4A4A]">
                  <span className="w-5 h-5 rounded-full bg-[#7F1734] flex items-center justify-center text-white text-xs font-bold">
                    {item.icon}
                  </span>
                  <span className="text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

