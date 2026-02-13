"use client";

import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "../animations";
import { TransitionLink } from "../transitions";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: "instagram", href: "#" },
    { icon: "linkedin", href: "#" },
    { icon: "twitter", href: "#" },
  ];

  return (
    <footer className="bg-[#7F1734] text-[#E8D8C5] pt-24 pb-8">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Crisis Notice */}
          <FadeIn className="lg:col-span-4">
            <div className="space-y-6">
              <h3 className="text-lg font-medium">Important Notice</h3>
              <p className="text-[#E8D8C5]/70 text-sm leading-relaxed">
                Hands of Sympathy is not a crisis service. If you or anyone you know 
                are in crisis or need immediate support:
              </p>
              <ul className="space-y-2 text-sm text-[#E8D8C5]/80">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E8D8C5] mt-2 flex-shrink-0" />
                  <span>Call Samaritans 24hr helpline: <strong>111 option 2</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E8D8C5] mt-2 flex-shrink-0" />
                  <span>Text <strong>SHOUT</strong> to 85258</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E8D8C5] mt-2 flex-shrink-0" />
                  <span>Go to your nearest A&E</span>
                </li>
              </ul>
            </div>
          </FadeIn>

          {/* Newsletter */}
          <FadeIn delay={0.1} className="lg:col-span-4">
            <div className="space-y-6">
              <h3 className="text-lg font-medium">Stay Connected</h3>
              <p className="text-[#E8D8C5]/70 text-sm leading-relaxed">
                Subscribe to receive updates about mental health resources and our services.
              </p>
              <form className="space-y-3">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl
                           text-[#E8D8C5] placeholder:text-[#E8D8C5]/50 text-sm
                           focus:outline-none focus:border-white/40 transition-colors"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-3 bg-[#E8D8C5] text-[#7F1734] rounded-xl
                           text-sm font-medium uppercase tracking-wider
                           hover:bg-white transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </FadeIn>

          {/* Quick Links & Social */}
          <FadeIn delay={0.2} className="lg:col-span-4">
            <div className="space-y-6">
              <h3 className="text-lg font-medium">Quick Links</h3>
              <StaggerContainer className="flex flex-col gap-3">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About Us" },
                  { href: "/why-it-works", label: "Why It Works" },
                ].map((link) => (
                  <StaggerItem key={link.href}>
                    <TransitionLink
                      href={link.href}
                      className="text-sm text-[#E8D8C5]/70 hover:text-[#E8D8C5] transition-colors"
                    >
                      {link.label}
                    </TransitionLink>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              <div className="pt-4">
                <h3 className="text-lg font-medium mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.icon}
                      href={social.href}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
                               hover:bg-white/20 transition-colors"
                    >
                      <SocialIcon name={social.icon} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#E8D8C5]/60">
            © {currentYear} Hands of Sympathy. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-[#E8D8C5]/60">
            <a href="#" className="hover:text-[#E8D8C5] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#E8D8C5] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    instagram: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    linkedin: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    twitter: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  };

  return icons[name] || null;
}
