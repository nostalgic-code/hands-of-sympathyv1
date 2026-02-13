"use client";

import { motion } from "framer-motion";
import { FadeIn } from "../animations";

const services = [
  {
    id: "01",
    label: "Compassionate Care",
    description:
      "Targeted and specialized modalities for psychological difficulties, including stress, depression, PTSD, and anxiety disorders.",
  },
  {
    id: "02",
    label: "Neurodevelopmental Assessments",
    description:
      "Assessments using ADOS-2, ADIR, and CAT-Q to identify traits aligning with Autism Spectrum Conditions.",
  },
  {
    id: "03",
    label: "Psychometric Testing",
    description:
      "Exploring and determining if a diagnosis sufficiently describes the challenges a young person faces.",
  },
  {
    id: "04",
    label: "Family Workshops",
    description:
      "Supporting family members with educational resources and therapeutic guidance for collective healing.",
  },
  {
    id: "05",
    label: "1:1 Therapy Sessions",
    description:
      "Personalized one-on-one sessions with evidence-based cognitive behavioral therapy approaches.",
  },
];

export function Services() {
  return (
    <section className="relative bg-[#FAFAF8] py-24 lg:py-32">
      {/* Header */}
      <div className="container mx-auto px-6 lg:px-12 mb-32 lg:mb-44">
        <div className="grid lg:grid-cols-2 gap-12 items-end">
          <FadeIn>
            <span className="inline-flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#7F1734]" />
              <span className="text-sm font-medium text-[#7F1734] uppercase tracking-[0.15em]">
                What We Offer
              </span>
            </span>
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-medium text-[#1A1A1A] leading-[1.1] tracking-tight">
              A safe space for your mental wellbeing
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-xl text-[#6B6B6B] max-w-lg leading-relaxed">
              We listen and help you identify coping strategies and other
              helpful ways of tackling your concerns with personalized care.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Spacer between header and cards */}
      <div className="h-24 lg:h-32" aria-hidden="true" />

      {/* Stacking Cards Container */}
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="service-card sticky"
              style={{
                top: `${100 + index * 70}px`,
                zIndex: 10 + index,
                backgroundColor: "#ffffff",
                transform: "translateZ(0)",
                WebkitTransform: "translateZ(0)",
              }}
            >
              <motion.div
                whileHover={{ y: -4, scale: 1.005 }}
                transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative bg-white rounded-2xl lg:rounded-3xl overflow-hidden
                           border border-[rgba(0,0,0,0.06)]
                           shadow-[0_4px_20px_rgba(0,0,0,0.04)]
                           hover:shadow-[0_20px_60px_rgba(127,23,52,0.1)]
                           transition-shadow duration-500 mb-4"
              >
                <div className="p-6 lg:p-8 xl:p-10">
                  <div className="grid grid-cols-1 md:grid-cols-[80px_1fr_auto] gap-6 items-center">
                    {/* Number */}
                    <div className="flex items-center md:justify-center">
                      <span className="text-5xl lg:text-6xl font-extralight text-[#7F1734]/20 leading-none tracking-tight">
                        {service.id}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-xl lg:text-2xl font-medium text-[#1A1A1A] mb-2 tracking-tight">
                        {service.label}
                      </h3>
                      <p className="text-[#6B6B6B] leading-relaxed text-base lg:text-lg max-w-2xl">
                        {service.description}
                      </p>
                    </div>

                    {/* Arrow Icon */}
                    <motion.div
                      whileHover={{ rotate: 45, scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                      className="hidden md:flex w-12 h-12 rounded-full bg-[#FAFAF8] 
                                items-center justify-center text-[#7F1734]
                                hover:bg-[#7F1734] hover:text-white transition-colors duration-300"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </motion.div>
                  </div>
                </div>

                {/* Accent Line */}
                <motion.div
                  className="h-1 bg-gradient-to-r from-[#7F1734] via-[#9B2E4F] to-transparent"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.5 }}
                  style={{ originX: 0 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom spacing to allow stacking to complete */}
      <div className="h-[200px]" />
    </section>
  );
}
