"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -8, scale: 1.01 } : {}}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`
        bg-white rounded-2xl p-8
        border border-[rgba(0,0,0,0.05)]
        shadow-[0_4px_20px_rgba(0,0,0,0.03)]
        transition-shadow duration-400
        hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  index?: number;
}

export function ServiceCard({ icon, title, description, index = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl p-8 border border-[rgba(0,0,0,0.05)] 
                 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(127,23,52,0.1)]"
    >
      <div className="w-14 h-14 rounded-xl bg-[#7F1734]/10 flex items-center justify-center
                      text-[#7F1734] mb-6 transition-all duration-300 
                      group-hover:bg-[#7F1734] group-hover:text-white group-hover:scale-110">
        {icon}
      </div>
      <h3 className="text-xl font-medium text-[#1A1A1A] mb-3">{title}</h3>
      <p className="text-[#6B6B6B] leading-relaxed">{description}</p>
    </motion.div>
  );
}

interface FeatureCardProps {
  number: string;
  title: string;
  description: string;
}

export function FeatureCard({ number, title, description }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative pl-16 py-6 border-t border-[rgba(0,0,0,0.08)]"
    >
      <span className="absolute left-0 top-6 text-5xl font-light text-[#7F1734]/20">
        {number}
      </span>
      <h4 className="text-lg font-medium text-[#1A1A1A] mb-2">{title}</h4>
      <p className="text-[#6B6B6B] text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}
