"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Header,
  Footer,
  ContactModal,
  Button,
  ArrowIcon,
} from "@/components";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function WhyItWorksPage() {
  const [contactOpen, setContactOpen] = useState(false);
  
  // Refs for GSAP animations
  const heroRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const approachRef = useRef<HTMLDivElement>(null);
  const approachItemsRef = useRef<HTMLDivElement[]>([]);
  const statsRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useRef<HTMLDivElement>(null);
  const modalitiesRef = useRef<HTMLDivElement>(null);
  const communityRef = useRef<HTMLDivElement>(null);

  const approaches = [
    { keyword: "Personalized", text: "We tailor every intervention to your unique needs, personality, and circumstances." },
    { keyword: "Cultural", text: "We adapt our approach based on your background, preferences, and lived experiences." },
    { keyword: "Evidence-Based", text: "Grounded in scientific research and proven therapeutic techniques." },
  ];

  const modalities = [
    { abbr: "CBT", name: "Cognitive Behavioural Therapy", desc: "Identify and change negative thought patterns" },
    { abbr: "ACT", name: "Acceptance and Commitment Therapy", desc: "Accept difficulties while committing to meaningful action" },
    { abbr: "CFT", name: "Compassion-Focused Therapy", desc: "Develop self-compassion to overcome shame" },
  ];

  const benefits = [
    "Improved mental wellbeing through structured conversations",
    "Practical tools to manage difficult emotions",
    "Recognition of negative thought patterns",
    "Better relationships with yourself and others",
  ];

  // Hero entrance animation
  useEffect(() => {
    if (!heroRef.current || !heroTitleRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      // Split text lines
      const lines = heroTitleRef.current!.querySelectorAll(".hero-line");
      
      tl.from(".hero-label", {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.3,
      })
      .from(lines, {
        y: "100%",
        duration: 1.2,
        stagger: 0.15,
      }, "-=0.6")
      .from(".scroll-indicator", {
        opacity: 0,
        duration: 1,
      }, "-=0.3");
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Approach section animations
  useEffect(() => {
    if (!approachRef.current) return;

    const ctx = gsap.context(() => {
      // Intro text
      gsap.from(".approach-intro", {
        scrollTrigger: {
          trigger: ".approach-intro",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 80,
        duration: 1,
        ease: "expo.out",
      });

      // Each approach item
      approachItemsRef.current.forEach((item, i) => {
        if (!item) return;
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        tl.from(item.querySelector(".approach-number"), {
          opacity: 0,
          x: -50,
          duration: 0.8,
          ease: "expo.out",
        })
        .from(item.querySelector(".approach-keyword"), {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: "expo.out",
        }, "-=0.5")
        .from(item.querySelector(".approach-text"), {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: "expo.out",
        }, "-=0.5")
        .from(item.querySelector(".approach-line"), {
          scaleX: 0,
          transformOrigin: "left",
          duration: 1,
          ease: "expo.inOut",
        }, "-=0.8");
      });
    }, approachRef);

    return () => ctx.revert();
  }, []);

  // Stats counter animation
  useEffect(() => {
    if (!statsRef.current) return;

    const ctx = gsap.context(() => {
      const counters = statsRef.current!.querySelectorAll(".stat-number");
      
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute("data-value") || "0");
        const suffix = counter.getAttribute("data-suffix") || "";
        
        ScrollTrigger.create({
          trigger: counter,
          start: "top 80%",
          onEnter: () => {
            gsap.to(counter, {
              duration: 2,
              ease: "power2.out",
              onUpdate: function() {
                const progress = this.progress();
                const current = Math.round(target * progress);
                (counter as HTMLElement).textContent = current + suffix;
              },
            });
          },
          once: true,
        });
      });

      // Stat labels
      gsap.from(".stat-label", {
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 70%",
        },
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.1,
        ease: "expo.out",
      });
    }, statsRef);

    return () => ctx.revert();
  }, []);

  // Benefits reveal
  useEffect(() => {
    if (!benefitsRef.current) return;

    const ctx = gsap.context(() => {
      const items = benefitsRef.current!.querySelectorAll(".benefit-item");
      
      items.forEach((item, i) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          x: -40,
          duration: 0.8,
          delay: i * 0.1,
          ease: "expo.out",
        });

        gsap.from(item.querySelector(".benefit-line"), {
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
          scaleX: 0,
          transformOrigin: "left",
          duration: 1.2,
          delay: i * 0.1 + 0.3,
          ease: "expo.inOut",
        });
      });
    }, benefitsRef);

    return () => ctx.revert();
  }, []);

  // Modalities stagger
  useEffect(() => {
    if (!modalitiesRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".modality-header", {
        scrollTrigger: {
          trigger: modalitiesRef.current,
          start: "top 70%",
        },
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "expo.out",
      });

      const items = modalitiesRef.current!.querySelectorAll(".modality-item");
      
      items.forEach((item, i) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
          opacity: 0,
          y: 60,
          duration: 0.8,
          delay: i * 0.15,
          ease: "expo.out",
        });
      });
    }, modalitiesRef);

    return () => ctx.revert();
  }, []);

  // Community section
  useEffect(() => {
    if (!communityRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: communityRef.current,
          start: "top 60%",
        },
      });

      tl.from(".community-quote", {
        scale: 0.5,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
      })
      .from(".community-heading", {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "expo.out",
      }, "-=0.5")
      .from(".community-text", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "expo.out",
      }, "-=0.5")
      .from(".community-cta", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "expo.out",
      }, "-=0.3");
    }, communityRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Header onOpenContact={() => setContactOpen(true)} />

      <main className="bg-[#FAFAF8]">
        {/* Hero */}
        <section ref={heroRef} className="min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-6xl">
              <span className="hero-label block text-[#7F1734] text-sm font-medium tracking-[0.3em] uppercase mb-8">
                Our Methodology
              </span>

              <h1 ref={heroTitleRef} className="text-[clamp(3rem,12vw,10rem)] font-light text-[#1A1A1A] leading-[0.9] tracking-[-0.03em]">
                <span className="block overflow-hidden">
                  <span className="hero-line block">Why it</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="hero-line block text-[#7F1734] font-medium italic">works</span>
                </span>
              </h1>
            </div>
          </div>

          <div className="scroll-indicator absolute bottom-12 left-1/2 -translate-x-1/2">
            <div className="w-px h-16 bg-gradient-to-b from-[#7F1734] to-transparent animate-pulse" />
          </div>
        </section>

        {/* Approach Section - Light Background */}
        <section ref={approachRef} className="py-32 lg:py-48 bg-[#FAFAF8]">
          <div className="container mx-auto px-6 lg:px-12">
            {/* Intro */}
            <div className="approach-intro max-w-4xl mb-24 lg:mb-40">
              <span className="text-[#7F1734] text-sm tracking-[0.3em] uppercase mb-6 block">
                Our Approach
              </span>
              <h2 className="text-4xl lg:text-6xl xl:text-7xl text-[#1A1A1A] font-light leading-[1.05]">
                Every person is unique.
                <span className="block text-[#7F1734] mt-2">So is our care.</span>
              </h2>
            </div>

            {/* Approach Items */}
            <div className="space-y-0">
              {approaches.map((item, i) => (
                <div
                  key={i}
                  ref={(el) => { if (el) approachItemsRef.current[i] = el; }}
                  className="relative py-16 lg:py-24"
                >
                  {/* Top border line */}
                  <div className="approach-line absolute top-0 left-0 right-0 h-px bg-[#1A1A1A]/10" />
                  
                  <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16">
                    {/* Number */}
                    <div className="approach-number lg:w-32 shrink-0">
                      <span className="text-[6rem] lg:text-[8rem] font-extralight text-[#7F1734]/10 leading-none">
                        0{i + 1}
                      </span>
                    </div>
                    
                    {/* Keyword */}
                    <div className="approach-keyword lg:w-[45%] shrink-0">
                      <h3 className="text-4xl lg:text-6xl xl:text-7xl text-[#1A1A1A] font-light tracking-[-0.02em]">
                        {item.keyword}
                      </h3>
                    </div>
                    
                    {/* Description */}
                    <div className="approach-text flex-1">
                      <p className="text-xl lg:text-2xl text-[#6B6B6B] font-light leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              {/* Bottom border */}
              <div className="h-px bg-[#1A1A1A]/10" />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section ref={statsRef} className="py-32 lg:py-48 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-24">
              <span className="text-[#7F1734] text-sm tracking-[0.3em] uppercase mb-4 block">
                What You Gain
              </span>
              <h2 className="text-4xl lg:text-6xl xl:text-7xl font-light text-[#1A1A1A] tracking-[-0.02em]">
                Measurable impact
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-12 lg:gap-20 mb-32">
              <div className="text-center">
                <span 
                  className="stat-number block text-[clamp(5rem,12vw,10rem)] font-extralight text-[#7F1734] leading-none mb-4"
                  data-value="14"
                  data-suffix="+"
                >
                  0
                </span>
                <span className="stat-label text-[#6B6B6B] text-lg tracking-wide">Years of experience</span>
              </div>
              <div className="text-center">
                <span 
                  className="stat-number block text-[clamp(5rem,12vw,10rem)] font-extralight text-[#7F1734] leading-none mb-4"
                  data-value="24"
                  data-suffix="hr"
                >
                  0
                </span>
                <span className="stat-label text-[#6B6B6B] text-lg tracking-wide">Response time</span>
              </div>
              <div className="text-center">
                <span 
                  className="stat-number block text-[clamp(5rem,12vw,10rem)] font-extralight text-[#7F1734] leading-none mb-4"
                  data-value="3"
                  data-suffix=""
                >
                  0
                </span>
                <span className="stat-label text-[#6B6B6B] text-lg tracking-wide">Integrated modalities</span>
              </div>
            </div>

            {/* Benefits */}
            <div ref={benefitsRef} className="max-w-5xl mx-auto">
              {benefits.map((text, i) => (
                <div key={i} className="benefit-item relative py-8">
                  <div className="flex items-start gap-8 lg:gap-16">
                    <span className="text-[#7F1734] text-sm font-medium pt-2 shrink-0">
                      0{i + 1}
                    </span>
                    <p className="text-2xl lg:text-4xl text-[#1A1A1A] font-light leading-snug">
                      {text}
                    </p>
                  </div>
                  <div className="benefit-line absolute bottom-0 left-0 right-0 h-px bg-[#1A1A1A]/10" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Modalities */}
        <section ref={modalitiesRef} className="py-32 lg:py-48 bg-[#7F1734]">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="modality-header text-center mb-24 lg:mb-32">
              <span className="text-[#E8D8C5]/60 text-sm tracking-[0.3em] uppercase mb-4 block">
                Our Methods
              </span>
              <h2 className="text-4xl lg:text-6xl xl:text-7xl font-light text-[#E8D8C5] tracking-[-0.02em]">
                Three modalities,
                <span className="block italic">one approach</span>
              </h2>
            </div>

            <div className="max-w-6xl mx-auto">
              {modalities.map((mod, i) => (
                <div
                  key={i}
                  className="modality-item group py-12 lg:py-16 border-t border-[#E8D8C5]/20 cursor-pointer"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12">
                    <span className="text-[clamp(3rem,8vw,6rem)] font-extralight text-[#E8D8C5]/20 leading-none lg:w-48 shrink-0 
                                   group-hover:text-[#E8D8C5] transition-colors duration-500">
                      {mod.abbr}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-2xl lg:text-3xl text-[#E8D8C5] font-light mb-3 
                                   group-hover:translate-x-4 transition-transform duration-500">
                        {mod.name}
                      </h3>
                      <p className="text-[#E8D8C5]/60 text-lg lg:text-xl font-light max-w-xl">
                        {mod.desc}
                      </p>
                    </div>
                    <div className="lg:w-16 flex justify-end">
                      <div className="w-12 h-12 rounded-full border border-[#E8D8C5]/30 flex items-center justify-center
                                    group-hover:bg-[#E8D8C5] transition-all duration-500">
                        <ArrowIcon className="w-5 h-5 text-[#E8D8C5] group-hover:text-[#7F1734] transition-colors duration-500 -rotate-45" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Community */}
        <section ref={communityRef} className="py-32 lg:py-48 bg-[#FAFAF8]">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-5xl mx-auto text-center">
              <span className="community-quote text-[clamp(6rem,20vw,15rem)] font-serif text-[#7F1734]/10 leading-none block mb-8">
                "
              </span>

              <h2 className="community-heading text-3xl lg:text-5xl xl:text-6xl font-light text-[#1A1A1A] leading-[1.2] mb-12">
                A shared experience calls for a{" "}
                <span className="italic text-[#7F1734]">shared solution</span>
              </h2>

              <p className="community-text text-xl lg:text-2xl text-[#6B6B6B] font-light leading-relaxed max-w-3xl mx-auto mb-16">
                When you join Hands of Sympathy, you become part of a recovery-focused
                community who understands what you&apos;re going through.
              </p>

              <div className="community-cta">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowIcon />}
                  onClick={() => setContactOpen(true)}
                >
                  Join Our Community
                </Button>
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
