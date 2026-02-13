"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button, ArrowIcon } from "../ui";
import { MagneticButton } from "../animations";
import { TransitionLink } from "../transitions";

interface HeaderProps {
  onOpenContact: () => void;
}

export function Header({ onOpenContact }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/why-it-works", label: "Why It Works" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled ? "bg-white/90 backdrop-blur-lg shadow-sm" : "bg-transparent"}
      `}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <TransitionLink href="/" className="relative z-10">
            <MagneticButton strength={0.15}>
              <motion.span
                className={`text-xl lg:text-2xl font-medium tracking-tight transition-colors duration-300
                  ${scrolled ? "text-[#7F1734]" : "text-[#7F1734]"}`}
              >
                Hands of Sympathy
              </motion.span>
            </MagneticButton>
          </TransitionLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center">
            <div
              className={`
                flex items-center gap-1 px-2 py-2 rounded-full transition-all duration-300
                ${scrolled ? "bg-[#F5F5F5]" : "bg-white/10 backdrop-blur-sm border border-white/20"}
              `}
            >
              {navLinks.map((link) => (
                <TransitionLink key={link.href} href={link.href}>
                  <MagneticButton strength={0.1}>
                    <motion.span
                      className={`
                        relative px-5 py-2.5 text-sm font-medium rounded-full
                        transition-all duration-300
                        ${pathname === link.href
                          ? "text-white bg-[#7F1734]"
                          : scrolled
                            ? "text-[#1A1A1A] hover:bg-[#E8E8E8]"
                            : "text-[#1A1A1A] hover:bg-white/20"}
                      `}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {link.label}
                    </motion.span>
                  </MagneticButton>
                </TransitionLink>
              ))}
            </div>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="primary"
              size="md"
              icon={<ArrowIcon />}
              onClick={onOpenContact}
            >
              Request a Call
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden relative z-10 w-10 h-10 flex items-center justify-center"
          >
            <div className="flex flex-col gap-1.5">
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className={`block w-6 h-0.5 transition-colors ${scrolled || mobileMenuOpen ? "bg-[#1A1A1A]" : "bg-[#7F1734]"}`}
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className={`block w-6 h-0.5 transition-colors ${scrolled || mobileMenuOpen ? "bg-[#1A1A1A]" : "bg-[#7F1734]"}`}
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className={`block w-6 h-0.5 transition-colors ${scrolled || mobileMenuOpen ? "bg-[#1A1A1A]" : "bg-[#7F1734]"}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-[#E8E8E8]"
          >
            <nav className="container mx-auto px-6 py-6">
              <div className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <TransitionLink
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`
                        block py-3 text-lg font-medium transition-colors
                        ${pathname === link.href ? "text-[#7F1734]" : "text-[#1A1A1A]"}
                      `}
                    >
                      {link.label}
                    </TransitionLink>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-4"
                >
                  <Button
                    variant="primary"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenContact();
                    }}
                    className="w-full justify-center"
                  >
                    Request a Call
                  </Button>
                </motion.div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
