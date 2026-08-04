"use client";

import LoginGate from "@/components/LoginGate";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";
import { useVisitorGate } from "@/lib/useVisitorGate";

export default function ProjectsPage() {
  const { passed, pass } = useVisitorGate();

  if (!passed) {
    return <LoginGate onEnter={pass} />;
  }

  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-24">
        <Projects standalone />
      </main>
      <Footer />
      <ChatbotWidget />
    </>
  );
}
