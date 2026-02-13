"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Header,
  Footer,
  ContactModal,
  FadeIn,
  Button,
  ArrowIcon,
} from "@/components";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutPage() {
  const [contactOpen, setContactOpen] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const credentials = [
    { label: "BABCP", desc: "British Association for Behavioural & Cognitive Psychotherapies" },
    { label: "NMC", desc: "Nursing and Midwifery Council Registration" },
    { label: "ACT", desc: "Acceptance and Commitment Therapy" },
    { label: "CFT", desc: "Compassion-Focused Therapy" },
    { label: "NET", desc: "Narrative Exposure Therapy for PTSD" },
  ];

  return (
    <>
      <Header onOpenContact={() => setContactOpen(true)} />

      <main>
        {/* Hero Section */}
        <section className="pt-40 pb-20 bg-gradient-to-br from-[#FAFAF8] to-[#F0EDE8]">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-4xl">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-block text-sm font-medium text-[#7F1734] uppercase tracking-wider mb-6"
              >
                About Us
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="display-heading text-[#1A1A1A] mb-8"
              >
                Who am I
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="body-large text-[#6B6B6B] max-w-2xl"
              >
                A dedicated mental health professional with over 14 years of
                experience promoting mental well-being.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="section bg-[#FAFAF8]">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-12 gap-16 items-start">
              {/* Image */}
              <div className="lg:col-span-5">
                <div ref={imageRef} className="sticky top-32">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative aspect-[4/5] rounded-3xl overflow-hidden"
                  >
                    <img
                      src="https://media.easy-peasy.ai/27feb2bb-aeb4-4a83-9fb6-8f3f2a15885e/4199fe9a-ddda-4fa2-8a88-2c6cab335a9f_medium.webp"
                      alt="Felix - Cognitive Behavioural Therapist"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#7F1734]/30 to-transparent" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-6 text-center"
                  >
                    <h3 className="text-2xl font-medium text-[#1A1A1A]">Felix</h3>
                    <p className="text-[#6B6B6B]">Cognitive Behavioural Therapist</p>
                  </motion.div>
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-7 space-y-12">
                <FadeIn>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-[#1A1A1A] text-lg leading-relaxed">
                      I am a Cognitive Behavioural Therapist (CBT) with a full
                      British Association for Behavioural & Cognitive
                      Psychotherapies (BABCP) accreditation and a Registered Mental
                      Health Nursing and Midwifery Council (NMC) full registration.
                    </p>

                    <p className="text-[#6B6B6B] leading-relaxed mt-6">
                      For over 14 years, I have dedicated my work to promoting the
                      mental well-being of people and improving understanding and
                      insight into their mental health conditions and needs. I have
                      completed professional development courses for meeting the
                      psychological needs of people who struggle with long-term
                      health conditions.
                    </p>

                    <p className="text-[#6B6B6B] leading-relaxed mt-6">
                      I have completed Acceptance and Commitment Therapy (ACT) and
                      Compassion-Focused Therapy (CFT) which have been useful when
                      working with patients who experience psychological
                      difficulties stemming from long-term health conditions like
                      Diabetes, Chronic Fatigue Syndrome, Chronic Pain and
                      Functional Neurological Disorder.
                    </p>

                    <p className="text-[#6B6B6B] leading-relaxed mt-6">
                      I have also completed Narrative Exposure Therapy (NET) for
                      Post Traumatic Stress Disorder (PTSD). Currently, I work as a
                      CBT therapist in private practice in Birmingham as well as
                      doing the same role in NHS.
                    </p>

                    <p className="text-[#6B6B6B] leading-relaxed mt-6">
                      I work with my partner who is a clinical Registered Mental
                      Health Nurse specialist within Children and Mental Health
                      Services (CAMHS) neurodevelopmental pathway. We have supported
                      young people with neurodevelopmental concerns and contributed
                      in compiling their Educational Healthcare Plan (EHCP) and also
                      supporting their family members.
                    </p>
                  </div>
                </FadeIn>

                {/* Credentials */}
                <FadeIn delay={0.2}>
                  <div className="pt-8 border-t border-[rgba(0,0,0,0.08)]">
                    <h3 className="text-xl font-medium text-[#1A1A1A] mb-6">
                      Qualifications & Accreditations
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {credentials.map((cred, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                          className="p-4 bg-white rounded-xl border border-[rgba(0,0,0,0.05)]"
                        >
                          <span className="text-lg font-medium text-[#7F1734]">
                            {cred.label}
                          </span>
                          <p className="text-sm text-[#6B6B6B] mt-1">{cred.desc}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </FadeIn>

                {/* CTA */}
                <FadeIn delay={0.3}>
                  <div className="pt-8">
                    <Button
                      variant="primary"
                      size="lg"
                      icon={<ArrowIcon />}
                      onClick={() => setContactOpen(true)}
                    >
                      Request a Consultation
                    </Button>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
