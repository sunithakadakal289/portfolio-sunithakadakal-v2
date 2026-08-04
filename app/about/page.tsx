"use client";

import LoginGate from "@/components/LoginGate";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";
import { useVisitorGate } from "@/lib/useVisitorGate";
import { useHashScroll } from "@/lib/useHashScroll";

export default function AboutPage() {
  const { passed, pass } = useVisitorGate();
  useHashScroll(passed);

  if (!passed) {
    return <LoginGate onEnter={pass} />;
  }

  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-20">
        <About standalone />
        <Skills />
        <Experience />
        <Education />
      </main>
      <Footer />
      <ChatbotWidget />
    </>
  );
}
