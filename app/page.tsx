"use client";

import LoginGate from "@/components/LoginGate";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatIDo from "@/components/WhatIDo";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Feedback from "@/components/Feedback";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";
import { useVisitorGate } from "@/lib/useVisitorGate";
import { useHashScroll } from "@/lib/useHashScroll";

export default function Home() {
  const { passed, pass } = useVisitorGate();
  useHashScroll(passed);

  if (!passed) {
    return <LoginGate onEnter={pass} />;
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhatIDo />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
        <Feedback />
      </main>
      <Footer />
      <ChatbotWidget />
    </>
  );
}
