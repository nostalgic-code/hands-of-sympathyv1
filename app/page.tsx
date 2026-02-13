"use client";

import { useState } from "react";
import {
  Header,
  Footer,
  ContactModal,
  Hero,
  Services,
  ParallaxSection,
  CTASection,
} from "@/components";

export default function Home() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <Header onOpenContact={() => setContactOpen(true)} />

      <main>
        <Hero onOpenContact={() => setContactOpen(true)} />
        <Services />
        <ParallaxSection />
        <CTASection onOpenContact={() => setContactOpen(true)} />
      </main>

      <Footer />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
